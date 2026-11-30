using System.IO;
using System.Security.Cryptography;
using System.Text;

namespace Himekagi;

internal static class Program
{
    [STAThread]
    private static void Main(string[] args)
    {
        ApplicationConfiguration.Initialize();

        // 作るものは、すべて Himekagi のフォルダ（exe のあるフォルダ）の中だけにする（AppData・ドキュメントには作らない）
        //   data   : 画面の部品（WebView2）の作業フォルダ（設定・最近使ったファイル・端末内の控え・下書き）と窓の位置
        //   backup : 自動バックアップの既定の置き場所（MainForm.DefaultBackupDir）
        // --profile <フォルダ> で data の場所を変えられる（動作確認用。普段は指定しない）
        var appDir = AppContext.BaseDirectory;
        var dataDir = Path.Combine(appDir, "data");
        var custom = false;
        for (var i = 0; i < args.Length - 1; i++)
            if (args[i] == "--profile") { dataDir = Path.GetFullPath(args[i + 1]); custom = true; }

        if (!custom && !CheckAppFolder(appDir)) return;

        // 二重起動の防止：2つ目は、すでに開いている Himekagi を前面に出して終わる
        using var mutex = new Mutex(true, MutexName(dataDir), out var createdNew);
        var activateName = MutexName(dataDir).Replace("Himekagi-", "Himekagi-activate-");
        if (!createdNew)
        {
            try { using var ev = EventWaitHandle.OpenExisting(activateName); ev.Set(); } catch { /* 先に起動した方が終了中 */ }
            return;
        }
        using var activate = new EventWaitHandle(false, EventResetMode.AutoReset, activateName);

        if (OldAppIsRunning(dataDir)) return;
        if (!custom) OfferRemoveOldExe(appDir, dataDir);

        Application.Run(new MainForm(dataDir, activate));
        GC.KeepAlive(mutex);
    }

    private static string MutexName(string dataDir, string app = "Himekagi") =>
        $"Local\\{app}-{Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(dataDir.ToLowerInvariant())))[..16]}";

    /// <summary>
    /// Himekagi のフォルダに書き込めるか確かめる。zip を展開せずに開いた・Program Files に置いた などは、理由を伝えて起動しない
    /// </summary>
    private static bool CheckAppFolder(string appDir)
    {
        var full = Path.GetFullPath(appDir);
        if (full.StartsWith(Path.GetFullPath(Path.GetTempPath()), StringComparison.OrdinalIgnoreCase))
        {
            Tell("zip の中から直接起動しているようです。\n\nこのままだと、設定やバックアップが一時フォルダに作られ、消えてしまいます。\nzip を右クリック →「すべて展開」で好きな場所（例: C:\\Tools\\Himekagi）に展開してから、その中の Himekagi.exe を起動してください。");
            return false;
        }
        try
        {
            var probe = Path.Combine(full, $".write-test-{Environment.ProcessId}");
            File.WriteAllText(probe, "");
            File.Delete(probe);
            return true;
        }
        catch
        {
            Tell($"このフォルダには書き込めないため、起動できません。\n{full}\n\nHimekagi は、設定・端末内の控え・バックアップを、Himekagi のフォルダの中（data・backup）に作ります。\nHimekagi のフォルダごと、書き込める場所（例: C:\\Tools\\Himekagi）に移してから起動してください。");
            return false;
        }
    }

    /// <summary>
    /// 前の名前（0.9.6 まで）の Kagibako が、同じデータを開いて動いていたら、知らせて起動しない
    /// （両方が同じ設定・端末内の控えを書き換えないように）
    /// </summary>
    private static bool OldAppIsRunning(string dataDir)
    {
        if (!Mutex.TryOpenExisting(MutexName(dataDir, "Kagibako"), out var running)) return false;
        running.Dispose();
        Tell("前の名前の Kagibako が起動しています。\n\nKagibako を終了してから（タスクトレイに残っていれば、そこからも終了）、もう一度 Himekagi を起動してください。");
        return true;
    }

    /// <summary>
    /// 前の名前（0.9.6 まで）の Kagibako.exe が同じフォルダに残っていたら、消すか1回だけ聞く。
    /// 上書きコピーで更新すると残り、前のショートカットから開くと古い本体が動き続けるため
    /// </summary>
    private static void OfferRemoveOldExe(string appDir, string dataDir)
    {
        var old = Path.Combine(appDir, "Kagibako.exe");
        var keep = Path.Combine(dataDir, "keep-old-exe");
        try
        {
            if (!File.Exists(old) || File.Exists(keep)) return;
            if (System.Diagnostics.FileVersionInfo.GetVersionInfo(old).ProductName != "Kagibako") return; // 別のプログラムなら触らない
            var answer = MessageBox.Show(
                $"Kagibako は、Himekagi に名前が変わりました。\n\n前の名前の本体が残っています。消しますか？\n{old}\n\n" +
                "設定・自動バックアップ・.kagi ファイルはそのままです。\nKagibako.exe のショートカットは使えなくなるので、Himekagi.exe で作り直してください。",
                "Himekagi", MessageBoxButtons.YesNo, MessageBoxIcon.Question);
            if (answer == DialogResult.Yes) { File.Delete(old); return; }
            Directory.CreateDirectory(dataDir);
            File.WriteAllText(keep, "");
        }
        catch (Exception ex)
        {
            Tell($"前の名前の本体を消せませんでした（{ex.Message}）。\nHimekagi はこのまま使えます。あとで手で消してください。\n{old}");
        }
    }

    private static void Tell(string text, MessageBoxIcon icon = MessageBoxIcon.Warning) =>
        MessageBox.Show(text, "Himekagi", MessageBoxButtons.OK, icon);
}
