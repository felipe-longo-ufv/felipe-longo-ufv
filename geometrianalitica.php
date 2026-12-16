<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'pt';
header('Location: geometrianalitica.html?lang=' . $lang, true, 302);
exit;
