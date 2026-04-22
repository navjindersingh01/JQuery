/**
 * jQuery Interactive Tutorial — script.js
 * =========================================
 * All demos are organized in sections matching the HTML.
 * Each block is clearly commented so beginners can follow along.
 * jQuery version: 3.5.1
 */

$(document).ready(function () {

  /* ============================================================
     EFFECTS DEMOS
  ============================================================ */


  // ----------------------------------------------------------
  // animate()
  // Moves the box to the right and changes its width, then back
  // ----------------------------------------------------------
  var animateToggled = false;

  $("#btn-animate").on("click", function () {
    if (!animateToggled) {
      // Animate: move right and increase size
      $("#animate-box").animate({
        marginLeft: "80px",   // shift right
        fontSize:   "1.1rem"  // grow text slightly
      }, 800);                // duration: 800ms
      animateToggled = true;
    }
  });

  // Reset button: snap back to original state
  $("#btn-animate-reset").on("click", function () {
    $("#animate-box").animate({
      marginLeft: "0px",
      fontSize:   "0.82rem"
    }, 400);
    animateToggled = false;
  });


  // ----------------------------------------------------------
  // clearQueue()
  // Queues up three slow animations, then lets user clear them
  // ----------------------------------------------------------
  $("#btn-queue-many").on("click", function () {
    var $box = $("#clearqueue-box");
    // Chain three slow color-shift animations via animate()
    $box
      .animate({ opacity: 0.2 }, 1500)
      .animate({ opacity: 1   }, 1500)
      .animate({ opacity: 0.2 }, 1500)
      .animate({ opacity: 1   }, 1500);
  });

  // clearQueue() removes all PENDING animations (current one continues)
  $("#btn-clearqueue").on("click", function () {
    $("#clearqueue-box").clearQueue().stop(); // stop() halts the running one too
  });


  // ----------------------------------------------------------
  // delay()
  // Fades out, waits 1 second, then fades back in
  // ----------------------------------------------------------
  $("#btn-delay").on("click", function () {
    $("#delay-box")
      .fadeOut(500)      // fade out over 500ms
      .delay(1000)       // wait 1000ms (1 second) before continuing
      .fadeIn(500);      // fade back in over 500ms
  });


  // ----------------------------------------------------------
  // dequeue()
  // Manually adds a function to the queue, then runs it on demand
  // ----------------------------------------------------------
  $("#btn-queue-fn").on("click", function () {
    // Add a custom function to the "fx" (animation) queue
    $("#dequeue-box").queue("fx", function (next) {
      // "next" must be called to advance the queue afterward
      $(this).css("background-color", "#fdf0e6").text("Function queued! Click dequeue()");
      // We intentionally do NOT call next() here — user must press dequeue
    });
    $("#dequeue-box").text("Function is waiting in queue…");
  });

  // dequeue() executes the next item in the queue
  $("#btn-dequeue").on("click", function () {
    $("#dequeue-box").dequeue("fx");
    // After dequeuing, reset the box text after a moment
    setTimeout(function () {
      $("#dequeue-box").css("background-color", "").text("Waiting...");
    }, 1500);
  });


  // ----------------------------------------------------------
  // fadeIn()
  // Fades in a hidden element over 800ms
  // ----------------------------------------------------------
  $("#btn-fadein").on("click", function () {
    // fadeIn() only works on elements that are hidden (display:none)
    $("#fadein-box").fadeIn(800);
  });

  $("#btn-fadein-reset").on("click", function () {
    $("#fadein-box").hide(); // instantly hide again
  });


  // ----------------------------------------------------------
  // fadeOut()
  // Fades out a visible element over 800ms
  // ----------------------------------------------------------
  $("#btn-fadeout").on("click", function () {
    $("#fadeout-box").fadeOut(800);
  });

  $("#btn-fadeout-reset").on("click", function () {
    $("#fadeout-box").show(); // instantly show again
  });


  // ----------------------------------------------------------
  // fadeTo()
  // Fades element to a specific opacity chosen by the slider
  // ----------------------------------------------------------

  // Update the displayed value as the slider moves
  $("#fadeto-range").on("input", function () {
    $("#fadeto-val").text($(this).val());
  });

  $("#btn-fadeto").on("click", function () {
    var targetOpacity = parseFloat($("#fadeto-range").val());
    // fadeTo(duration, opacity) — element stays in DOM flow even at opacity 0
    $("#fadeto-box").fadeTo(600, targetOpacity);
  });


  // ----------------------------------------------------------
  // fadeToggle()
  // Switches the element between faded-in and faded-out states
  // ----------------------------------------------------------
  $("#btn-fadetoggle").on("click", function () {
    // If visible → fade out; if hidden → fade in
    $("#fadetoggle-box").fadeToggle(600);
  });


  // ----------------------------------------------------------
  // finish()
  // Instantly completes ALL pending and running animations
  // ----------------------------------------------------------
  $("#btn-start-slow").on("click", function () {
    // A very slow (5 second) animation gives you time to click finish()
    $("#finish-box").animate({
      marginLeft: "120px",
      opacity: 0.3
    }, 5000);
  });

  // finish() skips straight to the end state of ALL queued animations
  $("#btn-finish").on("click", function () {
    $("#finish-box").finish();
    // Reset after finishing
    setTimeout(function () {
      $("#finish-box").animate({ marginLeft: "0px", opacity: 1 }, 300);
    }, 400);
  });


  // ----------------------------------------------------------
  // hide()
  // Hides the element with an animated collapse (slow)
  // ----------------------------------------------------------
  $("#btn-hide").on("click", function () {
    // "slow" = 600ms; animates height, width, and opacity simultaneously
    $("#hide-box").hide("slow");
  });

  $("#btn-hide-reset").on("click", function () {
    $("#hide-box").show(400);
  });


  // ----------------------------------------------------------
  // queue()
  // Queues animations and lets the user inspect the queue length
  // ----------------------------------------------------------
  $("#btn-add-queue").on("click", function () {
    var $box = $("#queue-box");
    // Add multiple slow animations to the queue
    $box
      .animate({ opacity: 0.1 }, 2000)
      .animate({ opacity: 1   }, 2000)
      .animate({ opacity: 0.4 }, 2000);

    // Immediately update the output to show how many are queued
    updateQueueOutput();
  });

  function updateQueueOutput() {
    // queue() with no arguments returns the current animation queue array
    var len = $("#queue-box").queue("fx").length;
    $("#queue-output").text("Queue length: " + len + " animation(s) pending");
  }

  $("#btn-check-queue").on("click", function () {
    updateQueueOutput();
  });


  // ----------------------------------------------------------
  // show()
  // Shows a hidden element with an animated expand (slow)
  // ----------------------------------------------------------
  $("#btn-show").on("click", function () {
    // "slow" = 600ms; animates height, width, and opacity
    $("#show-box").show("slow");
  });

  $("#btn-show-reset").on("click", function () {
    $("#show-box").hide(300);
  });


  // ----------------------------------------------------------
  // slideUp()
  // Collapses the element's height to zero (hides it vertically)
  // ----------------------------------------------------------
  $("#btn-slideup").on("click", function () {
    $("#slideup-box").slideUp("slow");
  });

  // Use slideDown() to reverse slideUp()
  $("#btn-slideup-reset").on("click", function () {
    $("#slideup-box").slideDown("slow");
  });


  // ----------------------------------------------------------
  // stop()
  // Halts whatever animation is currently running
  // ----------------------------------------------------------
  $("#btn-start-anim").on("click", function () {
    // Start a long 4-second animation so you have time to stop it
    $("#stop-box").animate({
      marginLeft: "100px",
      opacity: 0.2
    }, 4000).animate({
      marginLeft: "0px",
      opacity: 1
    }, 4000);
  });

  $("#btn-stop").on("click", function () {
    // stop(false, false) — halt current animation, keep queue intact
    // stop(true,  false) — halt + clear queue (what we want here)
    $("#stop-box").stop(true, false);
  });


  // ----------------------------------------------------------
  // toggle()
  // Uses the same collapse/expand animation as show()/hide()
  // ----------------------------------------------------------
  $("#btn-toggle").on("click", function () {
    // toggle("fast") — if visible: collapse-hide; if hidden: expand-show
    $("#toggle-box").toggle("fast");
  });



  /* ============================================================
     EVENTS DEMOS
  ============================================================ */


  // ----------------------------------------------------------
  // bind()
  // Attaches and detaches a click handler (deprecated, but useful to know)
  // ----------------------------------------------------------
  var bindHandlerAttached = false;

  $("#btn-bind").on("click", function () {
    if (!bindHandlerAttached) {
      // bind() attaches a named event handler (equivalent to .on() in older code)
      $("#bind-box").bind("click", function () {
        var count = (parseInt($("#bind-output").data("count") || 0)) + 1;
        $("#bind-output").data("count", count).text("Handler fired! Click count: " + count);
      });
      bindHandlerAttached = true;
      $(this).text("▶ Handler attached — now click the box");
    }
  });

  // unbind() removes the handler (deprecated counterpart of .off())
  $("#btn-unbind").on("click", function () {
    $("#bind-box").unbind("click");
    bindHandlerAttached = false;
    $("#btn-bind").text("▶ Attach bind() handler");
    $("#bind-output").removeData("count").text("Handler detached. Attach it again above.");
  });


  // ----------------------------------------------------------
  // blur()
  // Fires when the input loses focus
  // ----------------------------------------------------------
  // Bind a handler to the blur event on the text input
  $("#blur-input").blur(function () {
    $("#blur-output").text("Focus status: element lost focus (blur fired) ✓");
  });

  // Also show when focus is gained, for contrast
  $("#blur-input").focus(function () {
    $("#blur-output").text("Focus status: element has focus…");
  });


  // ----------------------------------------------------------
  // change()
  // Fires when the select value changes
  // ----------------------------------------------------------
  $("#change-select").change(function () {
    var selected = $(this).val();
    var label    = $(this).find("option:selected").text();

    if (selected) {
      // Show the chosen color and update the output text
      $("#change-output")
        .text("change() fired! You selected: " + label)
        .css("color", selected);
    } else {
      $("#change-output").text("No selection yet…").css("color", "");
    }
  });


  // ----------------------------------------------------------
  // click()
  // Fires every time the demo box is clicked
  // ----------------------------------------------------------
  var clickCount = 0;

  $("#click-box").click(function () {
    clickCount++;
    $("#click-output").text("click() fired! Click count: " + clickCount);
    // Brief visual flash to confirm the click registered
    $(this).css("background-color", "#fde8d0");
    var $box = $(this);
    setTimeout(function () { $box.css("background-color", ""); }, 200);
  });


  // ----------------------------------------------------------
  // dblclick()
  // Fires only on double-click (two rapid clicks)
  // ----------------------------------------------------------
  var dblClickCount = 0;

  $("#dblclick-box").dblclick(function () {
    dblClickCount++;
    $("#dblclick-output").text("dblclick() fired! Double-click count: " + dblClickCount);
    $(this).css("background-color", "#fde8d0");
    var $box = $(this);
    setTimeout(function () { $box.css("background-color", ""); }, 300);
  });


  // ----------------------------------------------------------
  // event.isDefaultPrevented()
  // Shows whether the link's default navigation was prevented
  // ----------------------------------------------------------
  $("#prevent-link").on("click", function (event) {
    var shouldPrevent = $("#prevent-toggle").is(":checked");

    if (shouldPrevent) {
      event.preventDefault(); // stop the link from navigating
    }

    // isDefaultPrevented() reflects whether we called preventDefault()
    var result = event.isDefaultPrevented();
    var msg = "isDefaultPrevented(): " + result;

    if (result) {
      $("#prevent-output")
        .text(msg + " → Navigation blocked!")
        .attr("class", "demo-output output-true");
    } else {
      $("#prevent-output")
        .text(msg + " → Link would navigate (we let it through)")
        .attr("class", "demo-output output-false");
    }
  });


  // ----------------------------------------------------------
  // event.isImmediatePropagationStopped()
  // Attaches TWO handlers; second handler checks if first stopped propagation
  // ----------------------------------------------------------

  // First handler (runs first)
  $("#immediate-box").on("click.handler1", function (event) {
    var shouldStop = $("#immediate-toggle").is(":checked");

    if (shouldStop) {
      // stopImmediatePropagation() prevents:
      //   1. The second handler on this SAME element from running
      //   2. The event bubbling up to parent elements
      event.stopImmediatePropagation();
    }
  });

  // Second handler (on same element — will be blocked if stopImmediatePropagation was called)
  $("#immediate-box").on("click.handler2", function (event) {
    // If we reach here, immediate propagation was NOT stopped
    var result = event.isImmediatePropagationStopped();
    $("#immediate-output")
      .text("isImmediatePropagationStopped(): " + result + " → 2nd handler ran ✓")
      .attr("class", "demo-output output-false");
  });

  // Intercept at document level to catch when handler2 was blocked
  $("#immediate-box").on("click", function (event) {
    if (event.isImmediatePropagationStopped()) {
      $("#immediate-output")
        .text("isImmediatePropagationStopped(): true → 2nd handler was blocked ✓")
        .attr("class", "demo-output output-true");
    }
  });


  // ----------------------------------------------------------
  // event.isPropagationStopped()
  // Child stops bubbling; parent reports whether it received the event
  // ----------------------------------------------------------

  // Child click handler
  $("#propagation-child").on("click", function (event) {
    var shouldStop = $("#propagation-toggle").is(":checked");

    if (shouldStop) {
      // stopPropagation() prevents the event from bubbling to parent elements
      event.stopPropagation();
    }

    var result = event.isPropagationStopped();
    $("#propagation-output")
      .text("isPropagationStopped(): " + result)
      .attr("class", "demo-output " + (result ? "output-true" : "output-false"));
  });

  // Parent click handler — only fires if propagation was NOT stopped
  $("#propagation-parent").on("click", function (event) {
    // Make sure this is a click on the parent itself, not the child bubbling up
    // When propagation is stopped, this handler never runs for child clicks
    if ($(event.target).is("#propagation-child") && !event.isPropagationStopped()) {
      $("#propagation-output")
        .text("isPropagationStopped(): false → parent received the event ✓")
        .attr("class", "demo-output output-false");
    }
  });

}); // end document.ready
