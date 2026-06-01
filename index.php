<?php
session_start();
if(!isset($_SESSION["login"])) {
    if($_SERVER["REQUEST_METHOD"]=="POST"){
        if($_POST["user"]=="admin" && $_POST["pass"]=="admin123"){
            $_SESSION["login"]=true;
            header("Location: index.php");
            exit;
        }
        $err="Login gagal";
    }
    ?>
    <h2>Login</h2>
    <?php if(isset($err)) echo $err; ?>
    <form method="post">
    User: <input name="user"><br>
    Password: <input type="password" name="pass"><br>
    <button>Login</button>
    </form>
    <?php
    exit;
}
?>
<!DOCTYPE html>
<html>
<head><title>Rekap Bulanan</title></head>
<body>
<h2>Aplikasi Rekap Bulanan</h2>
<p>Fitur contoh:</p>
<ul>
<li>Login pengguna</li>
<li>Penyimpanan database (siapkan MySQL)</li>
<li>Export Excel/PDF dapat ditambahkan</li>
<li>Rekap harian dan bulanan</li>
</ul>
<p>Versi awal untuk dikembangkan di hosting PHP/MySQL.</p>
</body>
</html>