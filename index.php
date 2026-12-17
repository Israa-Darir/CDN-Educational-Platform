<?php require 'data/content.php';
$p=$_GET['p']??'home'; $id=(int)($_GET['id']??0);
$nav=['home'=>'📊 لوحتي','lessons'=>'📚 الدروس','cards'=>'🗂️ البطاقات','compare'=>'⚖️ المقارنات','quiz'=>'📝 الاختبارات','summary'=>'⭐ الملخص الذهبي'];
function table(){global $compare;echo '<div class="scroll"><table><tr><th>التقنية</th><th>وظيفتها</th><th>الفرق: CDN</th><th>التشابه</th><th>للتذكر</th></tr>';foreach($compare as $r)echo '<tr><td>'.implode('</td><td>',$r).'</td></tr>';echo '</table></div>';}
function ul($a){echo '<ul><li>'.implode('</li><li>',$a).'</li></ul>';}
?><!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أكاديمية CDN</title><link rel="stylesheet" href="assets/css/style.css"></head><body>
<nav><b>أكاديمية CDN</b><?php foreach($nav as $k=>$v)echo "<a href='?p=$k'".($p==$k?" class='on'":"").">$v</a>";?></nav><main>
<?php if($p=='lesson'&&isset($lessons[$id])){[$t,$intro,$parts,$keys,$err]=$lessons[$id];
echo "<h1>$t</h1><p>$intro</p>";foreach($parts as $x)echo "<section><h2>$x[0]</h2><p>$x[1]</p></section>";
echo '<section class="key"><h2>للحفظ والخلاصة</h2>';ul($keys);echo '</section><section class="err"><h2>أخطاء شائعة</h2>';ul($err);echo "</section><a class='btn' href='?p=quiz&mode=lesson&id=$id'>اختبار الدرس</a> <button onclick='done($id)'>أنهيت الدرس</button>";
}elseif($p=='lessons'){echo '<h1>الدروس</h1>';foreach($lessons as $i=>$l)echo "<a class='card' href='?p=lesson&id=$i'><h2>$i. $l[0]</h2>$l[1]</a>";
}elseif($p=='compare'){echo '<h1>المقارنات</h1>';table();
}elseif($p=='summary'){echo '<h1>الملخص الذهبي</h1><button onclick="print()">طباعة / حفظ PDF</button>';foreach($lessons as $l){echo "<section><h2>$l[0]</h2>";ul(array_map(fn($x)=>"<b>$x[0]:</b> $x[1]",$l[2]));echo '<p><b>احفظ:</b> '.implode(' | ',$l[3]).'</p></section>';}table();
}elseif($p=='quiz'){echo '<h1>الاختبارات</h1><div id="app"></div>';
}elseif($p=='cards'){echo '<h1>البطاقات والمراجعة المتباعدة</h1><div id="app"></div>';
}else{echo '<h1>لوحة الطالب</h1><div id="app"></div>';}?>
</main><script>const D=<?=json_encode(['q'=>$q,'cards'=>$cards,'names'=>array_map(fn($l)=>$l[0],$lessons),'page'=>$p],JSON_UNESCAPED_UNICODE|JSON_HEX_TAG)?>;</script><script src="assets/js/app.js"></script></body></html>
