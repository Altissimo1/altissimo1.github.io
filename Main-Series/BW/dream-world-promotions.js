$(function() {
	showPromotionTimes();
	$("input[type=radio][name=promo-display]").change(showPromotions);
	showPromotions();
	setInterval(showPromotions, 60000); // Keep the statuses correct if the page is left open
});

// Change the dates from UTC to the visitor's own time zone
function showPromotionTimes() {
	$(".promo-time").each(function() {
		$(this).text(formatPromotionTime(Number(this.getAttribute("data-time"))));
	});
	$("#promo-zone").text(Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " ") || "your local time zone");
}

function formatPromotionTime(seconds) {
	var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	var date = new Date(seconds * 1000);
	var time = date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
	return date.getDate() + " " + months[date.getMonth()] + " " + date.getFullYear() + ", " + time;
}

// Update the status of each promotion, and show the ones that match the selected option
function showPromotions() {
	var view = $("input[type=radio][name=promo-display]:checked").val();
	var now = Date.now() / 1000;
	
	$(".promo-table").each(function() {
		var stripe = false;
		var anyVisible = false;
		var nextStart = 0;
		$(this).find("tr.promo").each(function() {
			var row = $(this);
			var from = Number(row.attr("data-from"));
			var until = Number(row.attr("data-until"));
			var ended = until > 0 && now >= until;
			
			var status = "available";
			if (now < from) {
				status = "upcoming";
				if (!nextStart || from < nextStart) nextStart = from;
			}
			else if (ended) status = "ended";
			
			// The schedule only says that "most" Pokémon promotions end on the end date
			var text = { available: "Available", upcoming: "Coming up", ended: row.attr("data-soft") ? "May have ended" : "Ended" }[status];
			row.find(".promo-status").text(text);
			
			// Each Pokémon has two rows: its main row, then a row with the icons for its moves
			var rows = row.add(row.next(".promo-icons"));
			var visible = view == "all" || view == status;
			rows.toggle(visible);
			if (!visible) return;
			anyVisible = true;
			
			// Redo the alternating row colors, since some rows may be hidden
			var suffix = stripe ? "-true" : "-false";
			rows.add(rows.find("[class*='-true'], [class*='-false']")).each(function() {
				this.className = this.className.replace(/-(true|false)(?= |$)/, suffix);
			});
			stripe = !stripe;
		});
		
		// If there is nothing to show, replace the table with a note
		var note = $(this).next(".promo-note");
		if (!note.length) note = $("<p class='promo-note'></p>").insertAfter(this);
		var message = "Nothing is currently scheduled.";
		if (view == "available")
			message = "Nothing is currently available. " + (nextStart ? "The next promotion starts on " + formatPromotionTime(nextStart) + "." : "No more promotions are currently scheduled.");
		note.text(message).toggle(!anyVisible);
		$(this).toggle(anyVisible);
	});
}
