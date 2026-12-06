// ハンバーガーボタンとドロワーメニュー
$("#js-button-drawer").on("click",function(){
    $(this).toggleClass("is-checked");
    $("#js-drawer").slideToggle();
    $("body").toggleClass("is-fixed");
})

// メニュー内のリンクをクリックしたときの処理
$(".header__nav-link").on("click", function() {
    // メニューが開いている場合のみ実行
    if ($("#js-button-drawer").hasClass("is-checked")) {
        $("#js-button-drawer").removeClass("is-checked"); // ボタンを元に戻す
        $("#js-drawer").slideUp(); // メニューを閉じる
        $("body").removeClass("is-fixed"); // スクロール固定を解除
    }
});