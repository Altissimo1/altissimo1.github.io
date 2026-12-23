$(function() {
	var dexButtons = $("input[type=radio][name=dex-display]");
	dexButtons.each(function() {
		if ($(this).is(":checked")) {
			$(this).trigger("click");
		}
	});
});

var dex = function dexClick() {

	var id = $(this).attr("id");
	
	if (id == "natdex") {
		$("#649-dex").show();
		$("#b2w2-dex").hide();
	}
	else if (id == "gamedex") {
		$("#649-dex").hide();
		$("#b2w2-dex").show();
		$(".natdex-hide").show();
	}
	else {
		$("#649-dex").hide();
		$("#b2w2-dex").show();
		$(".natdex-hide").hide();
	}
}