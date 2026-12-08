$(".tab-item").on("click", function () {
        var $this = $(this);
        var $panel = $("#" + $this.attr("aria-controls"));

        //1. 클릭한 탭만 on (선택 탭만 Tab 키로 들어올 수 있게 tabindex 0, 나머지 -1)
        $this.addClass("on").attr({ "aria-selected": "true", tabindex: "0" })
            .siblings(".tab-item").removeClass("on").attr({ "aria-selected": "false", tabindex: "-1" });

        //2. 같은 그룹의 패널만 숨기고, 연결된 패널 보이기 (바깥 탭 패널은 그대로)
        $panel.siblings(".tab-panel").removeClass("on").attr("hidden", "hidden");
        $panel.addClass("on").removeAttr("hidden");

        //3. 가로 스크롤 탭(tab-type02) : 클릭한 탭이 가운데 오도록 스크롤
        var $inner = $this.parent(".tab-list-inner");
        $inner.stop().animate({
            scrollLeft: $inner.scrollLeft() + $this.position().left - ($inner.width() - $this.outerWidth()) / 2
        }, 200);
    });