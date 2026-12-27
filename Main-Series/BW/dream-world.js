$(function() {
	$("input[type=radio][name=dw-display]").change(showDreamWorld);
	showDreamWorld();
});

// Show all Dream World Pokémon, or only the ones available in one set of games
function showDreamWorld() {
	var view = $("input[type=radio][name=dw-display]:checked").val();
	var table = $("#dw-table");
	
	table.find("tr.dw-bw-only, div.dw-bw").toggle(view != "B2W2");
	table.find("tr.dw-b2w2-only, div.dw-b2w2").toggle(view != "BW");
	table.find("span.dw-label").toggle(view == "All");
	
	// Redo the alternating row colors, since some rows may be hidden
	// Each Pokémon has two rows: its main row, then a row with the icons for its moves
	var stripe = false;
	table.find("tbody tr:not(.dw-icons)").each(function() {
		if (this.style.display == "none") return;
		var suffix = stripe ? "-true" : "-false";
		var rows = $(this).add($(this).next(".dw-icons"));
		rows.add(rows.find("[class*='-true'], [class*='-false']")).each(function() {
			this.className = this.className.replace(/-(true|false)(?= |$)/, suffix);
		});
		stripe = !stripe;
	});
}
