/*Code by android developers start here*/

var startLoc = null;
//var contentName = '152';
//step 1:-
var contentName = parseInt(localStorage.getItem("currentbrand"));
var currentContentId  = parseInt(localStorage.getItem('currentcontent'));
//ends
checkClickThrough();

document.getElementById("main_content").addEventListener("touchmove", touchHandler, false);
document.getElementById("main_content").addEventListener("touchstart", touchHandler, false);
function touchHandler(e) {

	if (e.type == "touchstart") {

			 if( e.touches.length == 1 ) { // one finger touch
			 	var touch = e.touches[ 0 ];
			 	startLoc = { x : touch.pageX, y : touch.pageY };
			 }

			} else if (e.type == "touchmove") {
				if( startLoc ) {
					var touch = e.touches[ 0 ];

					if( Math.abs( startLoc.x - touch.pageX ) > Math.abs( startLoc.y - touch.pageY ) )
					{
						e.preventDefault();
					}
					startLoc = null;
				}

			}
		}
		/*Code by android developers ends here*/
		$(document).ready(function(){

			var ua = navigator.userAgent;
	//var event = "touchstart";
	var event = (ua.match(/Ipad/i)) ? "touchstart" : "click";


	$(".left_arrow").click(function(event) {
		go_nav('b');
	});

	$(".right_arrow").click(function(event) {
		go_nav('f');
	});

	$(".slides").click(function(){
		var slideNum =	$(this).index()+1;
		console.log(slideNum);
		open_page("",slideNum);

	});

	$(".reference").removeClass("active");

	$('.reference').on('swipeleft swiperight', function(event) {
		event.stopPropagation();
	});

	$(".box_btn").bind("click",function(){
		$(".reference").toggleClass("active");
	});

	currentSlide();

		$("#main_content").swipe({
	   swipeLeft:function(event, direction, distance, duration, fingerCount) {
		
		//alert("swipeleft");
		//myconsole("swipeleft");
		var page_id =  parseInt($("#wrapper").attr("rel"));
		var last_page_id = $(".slides").length;
		var slide_jumper_open = $(".reference").hasClass("active");
		if(page_id == last_page_id+1)	{
			return
		} else{
			go_nav('f');
		}
	  },

	  swipeRight:function(event, direction, distance, duration, fingerCount) {
		
			//alert("swiperight");
		//myconsole("swiperight");
		var page_id =  parseInt($("#wrapper").attr("rel"));
		var slide_jumper_open = $(".reference").hasClass("active");

		if(page_id == 0){
			//console.log("First Slide");
			//myconsole("First Slide");
			return
		} else {
			go_nav('b');
		}

	  } ,

        //Default is 75px, set to 0 for demo so any distance triggers swipe
         threshold:0
	});
});

function go_nav(direction) {
var page_id =  parseInt($("#wrapper").attr("rel"));
			
		
var flag=0;
if(direction == 'b') {


	if(page_id >= 0){
		page_id = page_id - 1;
		//alert(page_id);
		//console.log(page_id);
		if(page_id == 0){
            flag=2;
        }
	}
	 if(flag == 2){
        localStorage.setItem("gotoNextPrevBrand" ,2);//if one than next if 2 than prev
        //flag == 0;
		var objectData={

         "gotoNextPrevBrand": localStorage.getItem("gotoNextPrevBrand"),
          "previousslide": localStorage.getItem("previousslide"),
         "slideId": page_id
         };
  var params = {
  "query" : objectData,
  "type" : "brandNavigation",
  "callback" : "checkLastPgFn"
  };

	setTimeout(function () {
        if (
          window.messageHandler &&
          typeof window.messageHandler.postMessage === "function"
        ) {
          window.messageHandler.postMessage(JSON.stringify(params));
        }
      }, 0); //pageswipe //pageswipe
	
		//window.location = "js-call:" + "1" + ":" + encodeURIComponent(JSON.stringify({query:'NODATA', type:'brandNavigation', callback:'checkLastPgFn'}));
    }else{
        localStorage.setItem("gotoNextPrevBrand" ,0);
		var objectData={

         "gotoNextPrevBrand": localStorage.getItem("gotoNextPrevBrand"),
          "previousslide": localStorage.getItem("previousslide"),
         "slideId": page_id
         };
  var params = {
  "query" : objectData,
  "type" : "brandNavigation",
  "callback" : "checkLastPgFn"
  };

	setTimeout(function () {
        if (
          window.messageHandler &&
          typeof window.messageHandler.postMessage === "function"
        ) {
          window.messageHandler.postMessage(JSON.stringify(params));
        }
      }, 0); //pageswipe //pageswipe
	}
	
}else {
	

	if(page_id <= 1){
		page_id = page_id + 1;
		//alert(page_id);
		if(page_id == 2){
            flag=1;
        }
	}
	    if(flag == 1){
        localStorage.setItem("gotoNextPrevBrand" ,1);//if one than next if 2 than prev
         flag == 0;
		 var objectData={

         "gotoNextPrevBrand": localStorage.getItem("gotoNextPrevBrand"),
          "previousslide": localStorage.getItem("previousslide"),
         "slideId": page_id
         };
  var params = {
  "query" : objectData,
  "type" : "brandNavigation",
  "callback" : "checkLastPgFn"
  };


	setTimeout(function () {
        if (
          window.messageHandler &&
          typeof window.messageHandler.postMessage === "function"
        ) {
          window.messageHandler.postMessage(JSON.stringify(params));
        }
      }, 0); //pageswipe //pageswipe
		 //window.location = "js-call:" + "1" + ":" + encodeURIComponent(JSON.stringify({query:'NODATA', type:'brandNavigation', callback:'checkLastPgFn'}));
    }else{
        localStorage.setItem("gotoNextPrevBrand" ,0);
		var objectData={

         "gotoNextPrevBrand": localStorage.getItem("gotoNextPrevBrand"),
          "previousslide": localStorage.getItem("previousslide"),
         "slideId": page_id
         };
  var params = {
  "query" : objectData,
  "type" : "brandNavigation",
  "callback" : "checkLastPgFn"
  };

	setTimeout(function () {
        if (
          window.messageHandler &&
          typeof window.messageHandler.postMessage === "function"
        ) {
          window.messageHandler.postMessage(JSON.stringify(params));
        }
      }, 0); //pageswipe //pageswipe
  
    }


}



$("#wrapper").attr("rel",page_id);

var content="";
if(flag==0){
var pg_content = set_pg_content(page_id);

	$("#main_content").html(pg_content);
    if (page_id === 1) startMoment();
}
	//console.log("pg : "+page_id);
	if(page_id==4){
		/* $(".box2").click(function(event) {
			open_page("",5)
		});
		$(".box3").click(function(event) {
			open_page("",6)
		});
		$(".box4").click(function(event) {
	 		open_page("",7)
	 	});
		$(".box5").click(function(event) {
	 		open_page("",8)
	 	});
		$(".box6").click(function(event) {
	 		open_page("",9)
	 	});
		$(".box7").click(function(event) {
	 		open_page("",10)
	 	});
		$(".box8").click(function(event) {
	 		open_page("",11)
	 	}); */
		
	}
	 checkClickThrough();
}

function set_pg_content(pg_id){
//step 6:-
//console.log("++++++++pg_id++++"+pg_id+"+++++++currentslide++++++"+localStorage.getItem("currentslide")+"++++++previousslide++++++"+localStorage.getItem("previousslide"));
		
$(".reference").removeClass("active");
currentSlide();
var selectedContentPath='';
switch(pg_id){
	case 1:
	content = momentMarkup;
	break;
}

return content;

}

function showDiv() {
   document.getElementById('welcomeDiv').style.display = "block";
}
function showDiv2() {
   document.getElementById('welcomeDiv2').style.display = "block";
}


function open_page(url,page_id){
	 //alert("===openpage====");
	localStorage.getItem('currentbrand');
    localStorage.getItem('currentcontent');
    localStorage.getItem('currentcontentbrandId');
    localStorage.getItem('current');
	localStorage.setItem("gotoNextPrevBrand" ,0);
	//alert("====currentbrand======"+localStorage.getItem('currentbrand'));
	//alert("====currentcontent======"+localStorage.getItem('currentcontent'));
	//alert("====currentcontentbrandId======"+localStorage.getItem('currentcontentbrandId'));
	//alert("====current======"+localStorage.getItem('current'));
	//alert("====previousslide======"+localStorage.getItem("previousslide"));
	//alert("====page_id======"+page_id);
		var objectData={

         "gotoNextPrevBrand": localStorage.getItem("gotoNextPrevBrand"),
          "previousslide": localStorage.getItem("previousslide"),
         "slideId": page_id
         };
  var params = {
  "query" : objectData,
  "type" : "brandNavigation",
  "callback" : "checkLastPgFn"
  };

	setTimeout(function () {
        if (
          window.messageHandler &&
          typeof window.messageHandler.postMessage === "function"
        ) {
          window.messageHandler.postMessage(JSON.stringify(params));
        }
      }, 0); //pageswipe //pageswipe
	
	 $("#wrapper").attr("rel",page_id);
	 var content="";
	 var pg_content = set_pg_content(page_id);

	 	$("#main_content").html(pg_content);
    if (page_id === 1) startMoment();

	 if(page_id==4){
		$(".box2").click(function(event) {
			open_page("",5)
		});
		$(".box3").click(function(event) {
			open_page("",6)
		});
		$(".box4").click(function(event) {
	 		open_page("",7)
	 	});
		$(".box5").click(function(event) {
	 		open_page("",8)
	 	});
		$(".box6").click(function(event) {
	 		open_page("",9)
	 	});
		$(".box7").click(function(event) {
	 		open_page("",10)
	 	});
		$(".box8").click(function(event) {
	 		open_page("",11)
	 	});
	 }
	  checkClickThrough();
	}

	function checkClickThrough(){
	var currentslide=localStorage.getItem("currentslide");
	//alert(currentslide);
	document.getElementById("click_through").innerHTML='';

	if(currentslide == 1){
	document.getElementById("click_through").innerHTML='';
		}
    if(currentslide == 2){
	document.getElementById("click_through").innerHTML='';
		}

	}

	function checkBtns(refNum){
		switch(refNum){
			case 1:
			open_page('',1);
            break;
		}
	}

	function currentSlide(){
		var curr_id =  parseInt($("#wrapper").attr("rel"));
		$(".slides").removeClass("active");
		$(".slides:nth-child("+curr_id+")").addClass("active");
	}

	var ln = 0;
	function myconsole(msg){

		var oldMsg = "</br>"+ln+". "+$("#myconsole").html();
		ln++
		$("#myconsole").html(msg+oldMsg);
	}

function currentTimeInDatabaseFormat(){//to get current time in dd-mm-yyyy hh:mm:ss
	var year = new Date().getFullYear();
	var month = new Date().getMonth();
		month = parseInt(month)+1;
	if(month.toString().length==1){
		month="0"+month;
	}

	var date = new Date().getDate();
	if(date.toString().length==1){
		date="0"+date;
	}

	var hour = new Date().getHours();
	if(hour.toString().length==1){
		hour="0"+hour;
	}

	var minutes = new Date().getMinutes();
	if(minutes.toString().length==1){
		minutes="0"+minutes;
	}

	var seconds = new Date().getSeconds();
	if(seconds.toString().length==1){
		seconds="0"+seconds;
	}

	var duration= year+"-"+month+"-"+date+"-"+hour + ":" + minutes + ":" + seconds;
	return duration;
}

$(document).ready(function(){
	$('body').on('click','.touchbtn',function(){
		$('.right_arrow').trigger( "click" );
	})

	$(document).on('click','.btnshow',function(){
//alert('hi')
		$('.touchbtn').css("display","block");
	})
})

/*--------------------- animation javascript -----------------------*/

function hit_pop1() {
	$('.hit_1').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop1').css("display","none");
}

function hit_pop2() {
	$('.hit_2').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop2').css("display","none");
}

function hit_pop3() {
	$('.hit_3').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop3').css("display","none");
}

function hit_pop4() {
	$('.hit_4').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop4').css("display","none");
}

function hit_pop5() {
	$('.hit_5').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop5').css("display","none");
}

function hit_pop6() {
	$('.hit_6').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop6').css("display","none");
}

function hit_pop7() {
	$('.hit_7').css("display","block");
	$('.hit_close1').css("display","block");
	$('.hit_pop7').css("display","none");
}

function hit_close1() {
	$('.hit_1').css("display","none");
	$('.hit_2').css("display","none");
	$('.hit_3').css("display","none");
	$('.hit_4').css("display","none");
	$('.hit_5').css("display","none");
	$('.hit_6').css("display","none");
	$('.hit_7').css("display","none");
	$('.hit_pop1').css("display","block");
	$('.hit_pop2').css("display","block");
	$('.hit_pop3').css("display","block");
	$('.hit_pop4').css("display","block");
	$('.hit_pop5').css("display","block");
	$('.hit_pop6').css("display","block");
	$('.hit_pop7').css("display","block");
	$('.hit_close1').css("display","none");
}

function takeCover() {
		open_page("",1);
}
// Slide 1. Positions below use the original 1080 x 810 artwork coordinates.
var momentAudio;
var closeMoment;
function startMoment() {
    if (closeMoment) closeMoment();
    var stage = document.getElementById('moment');
    if (!stage) return;
    var $stage = $(stage);
    var ring = stage.querySelector('.ring');
    var portraits = stage.querySelectorAll('.portrait');
    var video = stage.querySelector('video');
    var home = {x: 705, y: 676};
    var held = null, active = false, finger = null, count = 0;
    var ready = false, closed = false, playRequested = false;
    var introTimer, openingTimer, fallbackTimer;
    var $doc = $(document);
    function fit() {
        var width = Math.min(1080, document.documentElement.clientWidth, window.innerHeight * 4 / 3);
        $('#wrapper').css('max-width', width + 'px');
    }
    fit();
    $(window).on('resize.moment', fit);
    function open() {
        if (closed) return;
        $stage.addClass('opening');
        openingTimer = setTimeout(function () { ready = true; }, 2550);
    }
    var images = stage.querySelectorAll('img'), remaining = images.length;
    function loaded() { if (--remaining === 0) open(); }
    $.each(images, function () {
        if (this.complete) loaded();
        else $(this).one('load.moment error.moment', loaded);
    });

    function position(el, p) {
        el.style.left = (p.x / 1080 * 100) + '%';
        el.style.top = (p.y / 810 * 100) + '%';
    }
    function point(event) {
        var e = event.originalEvent || event, t = e;
        if (e.changedTouches) {
            t = null;
            for (var i = 0; i < e.changedTouches.length; i++) {
                if (finger === null || e.changedTouches[i].identifier === finger) {
                    t = e.changedTouches[i]; break;
                }
            }
        }
        if (!t) return null;
        var box = stage.getBoundingClientRect();
        return {x: (t.clientX-box.left)*1080/box.width, y: (t.clientY-box.top)*810/box.height, id: t.identifier};
    }
    function sound(success) {
        if (!momentAudio) return;
        var now = momentAudio.currentTime;
        var osc = momentAudio.createOscillator(), gain = momentAudio.createGain();
        osc.frequency.setValueAtTime(success ? 540 : 390, now);
        osc.frequency.exponentialRampToValueAtTime(success ? 890 : 570, now + .12);
        gain.gain.setValueAtTime(.001, now);
        gain.gain.exponentialRampToValueAtTime(.11, now + .014);
        gain.gain.exponentialRampToValueAtTime(.001, now + .22);
        osc.connect(gain); gain.connect(momentAudio.destination);
        osc.start(now); osc.stop(now + .23);
    }
    function move(p) {
        position(ring, p);
        if (held === null) {
            var nearest = null, best = Infinity;
            $.each(portraits, function (i) {
                if ($(this).hasClass('placed')) return;
                var dx = p.x - (i === 0 ? 312 : 510), dy = p.y - 272;
                var distance = dx*dx + dy*dy;
                if (Math.abs(dx) < 69 && Math.abs(dy) < 63 && distance < best) {
                    nearest = this; best = distance;
                }
            });
            if (nearest) {
                held = nearest; $(held).addClass('held'); sound(false);
            }
        }
        if (held) position(held, p);
    }
    function reset() {
        if (held) {
            $(held).removeClass('held');
            held.style.left = ''; held.style.top = '';
        }
        held = null; active = false; finger = null;
        position(ring, home); $doc.off('.momentDrag');
    }
    function end(event) {
        var p = point(event);
        if (!p) return;
        event.preventDefault(); event.stopPropagation();
        if (event.type !== 'touchcancel') {
            move(p);
            if (held && p.x >= 330 && p.x <= 516 && p.y >= 246 && p.y <= 586) {
                $(held).removeClass('held').addClass('placed');
                position(held, {x: 424, y: 324});
                held.style.zIndex = String(2 + count);
                held = null; count++; sound(true);
            }
        }
        reset();
        if (count === 2) {
            ready = false;
            $(ring).add(stage.querySelector('.prompt')).hide();
            // Prime the same inline player inside the final release gesture.
            var prime = video.play();
            video.pause();
            if (prime && prime.catch) prime.catch(function () {});
            $stage.trigger('brepizo:complete');
        }
    }
    function drag(event) {
        var p = point(event);
        if (!p) return;
        event.preventDefault(); event.stopPropagation(); move(p);
    }
    $stage.on('mousedown.moment touchstart.moment', function (event) {
        if ($(event.target).is('button')) return;
        var p = point(event);
        if (!p || Math.abs(p.x-home.x)>64 || Math.abs(p.y-home.y)>64) return;
        event.stopPropagation();
        if (!ready || active) return;
        if (event.type === 'mousedown' && event.which !== 1) return;
        event.preventDefault(); event.stopPropagation();
        $stage.addClass('drag-started');
        active = true; finger = p.id == null ? null : p.id;
        var Audio = window.AudioContext || window.webkitAudioContext;
        if (Audio && !momentAudio) momentAudio = new Audio();
        if (momentAudio && momentAudio.state === 'suspended') momentAudio.resume();
        if (video.readyState === 0) video.load();
        var touch = event.type === 'touchstart';
        $doc.on(touch ? 'touchmove.momentDrag' : 'mousemove.momentDrag', drag)
            .on(touch ? 'touchend.momentDrag touchcancel.momentDrag' : 'mouseup.momentDrag', end);
    });
    // One event per completed scene. Keep the scene visible until video is playing.
    function playIntro() {
        if (closed) return;
        playRequested = true;
        $stage.removeClass('needs-tap');
        function fallback() { if (!closed && video.paused) $stage.addClass('needs-tap'); }
        var result = video.play();
        if (result && result.catch) result.catch(fallback);
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(fallback, 1400);
    }
    $stage.one('brepizo:complete.moment', function () {
        introTimer = setTimeout(playIntro, 1000);
    });
    $(video).on('playing.moment', function () {
        if (playRequested) $stage.removeClass('needs-tap').addClass('playing');
    });
    $stage.find('.play-intro').on('click.moment', playIntro);
    $(window).on('blur.moment', function () { if (active) reset(); });
    closeMoment = function () {
        closed = true; reset(); video.pause();
        clearTimeout(openingTimer); clearTimeout(introTimer); clearTimeout(fallbackTimer);
        $(window).off('.moment'); $stage.off('.moment'); $(images).off('.moment');
        $('#wrapper').css('max-width', '');
    };
}
