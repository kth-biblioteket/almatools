//
//
// https://bitbucket.org/curtin-library/virtual-bookshelf/src/master/
//
//

(function () {

    var firstScript
    var script;

    script = document.createElement('script');
    script.charset = "utf-8";
    script.async = false; // important: we want to execute translations first
    script.src = "https://code.jquery.com/jquery-3.5.1.js";
    //script.src = "https://ajax.googleapis.com/ajax/libs/jquery/1.8.3/jquery.min.js";
    firstScript = document.scripts[0];
    if (typeof jQuery === 'undefined') {
        document.body.appendChild(script)
    }

    // Hämta eventuella parametrar som angivits från anropande sida.

    window.$newbooks.custom_texts.START_TEXT = window.$newbooks.custom_texts.START_TEXT || ''

    window.$newbooks = window.$newbooks || {};

    window.$newbooks.min_publication_date = window.$newbooks.min_publication_date||0;

    //Aktiveringsdatum(default?)
    window.$newbooks.activationdate = window.$newbooks.activationdate||"2000-01-01";

    //Booktyp P=Printed, E=Online
    window.$newbooks.booktype = window.$newbooks.booktype||"all";

    //antal titlar att visa (default?)
    window.$newbooks.nroftitlestoshow = window.$newbooks.nroftitlestoshow||"10";

    window.$newbooks.dewey = window.$newbooks.dewey||"";

    window.$newbooks.lang = window.$newbooks.lang||"en";

    window.$newbooks.widgettype = window.$newbooks.widgettype||"list";

    window.$newbooks.carouseltype = window.$newbooks.carouseltype||"carousel";

    window.$newbooks.shelfheight = window.$newbooks.shelfheight||"150";

    //Bildhöjd på puff fullscreen(>960px?) i polopoly = 150px
    window.$newbooks.maxshelfheight = window.$newbooks.maxshelfheight||"150";

    window.$newbooks.nocoverfontsize = window.$newbooks.nocoverfontsize||"20";

    window.$newbooks.stepInterval = window.$newbooks.stepInterval||"5000";

    window.$newbooks.stepDuration = window.$newbooks.stepDuration||"2000";

    // Pausknappens utseende: "icontext" (ikon + text), "icon" (endast ikon, texten finns kvar för skärmläsare) eller "none" (ingen knapp)
    window.$newbooks.pausebuttonstyle = window.$newbooks.pausebuttonstyle||"icontext";

    // Pausknappens placering: "center", "left", "right" (under karusellen) eller "inside-left", "inside-right" (i det lediga utrymmet nere i karusellens hörn)
    window.$newbooks.pausebuttonposition = window.$newbooks.pausebuttonposition||"center";

    let kthbstyle = 
    `<style>
        .newbooks {
            display:flex;
            flex-wrap:wrap;
        }
        
        .bookitem {
            display: flex;
            flex-direction:column;
            padding-bottom:10px;
            width:200px;
            margin-right: 5px
        }
        
        .bookcoverimage {
            width: 200px;
            height: 260px;
            border: 1px solid #ccc;
            margin-bottom: 10px;
        }
        
        .shape {
            display: flex;
            align-items: center;
            text-align: center;
            background-color: rgba(36,160,216,1);
            width: 200px;
            height: 260px;
            color: white;
            position: relative;
            padding: 20px;
            margin-bottom: 10px;
            box-sizing: unset;
            line-height: 1rem;
        }
        
        .bookdata>div {
            padding-bottom:5px
        }
        
        .bookitemtitle {
        }
        
        .kthbookshelf {
            width: 100%; 
            max-height: ${window.$newbooks.maxshelfheight}px;
        }

        .shelf-image-container {
            margin: 0 auto;
            padding: 0 0 8px 0;
            text-decoration: none;
        }
        .shelf-image-container {
            width: 158px;
            height: 200px;
            margin: 20px 5px 0 5px;
            text-align: center;
        }
        .shelf-image-container image {
            border: none;
        }
        
        .shelf-image-substitute {
            overflow: hidden;
            position: relative;
            color: white;
            font-family: Verdana, Verdana, Geneva, sans-serif;
            display: inline-block;
            text-align: center;
            vertical-align: top;
            padding: 0 6px 0 14px;
            text-shadow: 0 1px 3px rgba(0,0,0,0.3);
        }
        .shelf-image-substitute {
            width: 125px;
            height: 192px;
            font-size: 18px;
        }
        .shelf-image-bg {
            position: absolute;
            left: 0;
            top: 0;
            right: 0;
            bottom: 0;
            background-size: 100% 100%;
        }
        .shelf-image-title,
        .shelf-image-subtitle,
        .shelf-image-authors {
            display: inline-block;
            z-index: 0;
        }
        .shelf-image-title {
            position: relative;
            padding-top: 0.5em;
        }
        .shelf-image-subtitle {
            position: relative;
            padding-top: 0.5em;
            font-size: 9px;
        }
        .shelf-image-authors {
            position: absolute;
            font-size: 11px;
            padding: 1em 0 1.5em 0;
            bottom: 0;
            left: 14px;
            right: 6px;
        }
        .shelf-image-authors.static {
            position: static;
        }
        
        .shelf-ie-no-text-shadow {
            text-shadow: none;
        }
        .shelf-ie-box-shadow {
            position: absolute;
            filter: progid:DXImageTransform.Microsoft.Blur(PixelRadius='5',MakeShadow='true',ShadowOpacity='0.25');
            background: black;
        }
        .shelf-ie-text-shadow {
            position: absolute;
            left: -2px;
            right: 2px;
            top: -1px;
            bottom: 1px;
            z-index: -1;
            filter: progid:DXImageTransform.Microsoft.Blur(PixelRadius='2',MakeShadow='true',ShadowOpacity='0.25');
        }
        .shelf-image-title > .shelf-ie-text-shadow {
            padding-top: 0.5em;
        }
        .shelf-image-subtitle > .shelf-ie-text-shadow {
            padding-top: 0.5em;
        }
        .shelf-image-authors > .shelf-ie-text-shadow {
            padding: 1em 0 1.5em 0;
        }

        @media (max-width: 768px) {
        
            .kthbookshelf {
                max-height: 100%;
            }
        }

        @media (max-width: 500px) {
            .bookitem {
                width:145px;
            }
            
            .bookcoverimage {
                width:145px;
                height:189px;
            }
            
            .shape{
                width:145px;
                height:189px;
            }
        
            .kthbookshelf {
                max-height: 100%;
            }
        }
    </style>`;
    
    //document.head.insertAdjacentHTML("beforeend", kthbstyle)

    var ss = document.createElement("link");
    ss.type = "text/css";
    ss.rel = "stylesheet";
    ss.href = `${window.$newbooks.css_url}`;
    document.getElementsByTagName("head")[0].appendChild(ss);

    
    //Skapa lista eller karusell beroende på angiven typ
    switch(window.$newbooks.widgettype) {
        case 'list':
            createbooklist();
            break;
        case 'carousel':
            createbookcarousel(window.$newbooks.carouseltype);
            break;
        default:
            createbooklist();
    }
   
}());

function createbooklist() {

    var endpoint = `${window.$newbooks.api_endpoint}` + window.$newbooks.activationdate;
    if(window.$newbooks.dewey) {
        endpoint += '&dewey=' + window.$newbooks.dewey; 
    }
    var apiKey = '';

    //Språkanpassning
    if(window.$newbooks.lang == 'sv') {
        bookitempublishedtext = 'Utgiven: ';
        bookitemtype_E_text = 'E-bok';
        bookitemtype_P_text = 'Tryckt bok';
    } else {
        bookitempublishedtext = 'Published: ';
        bookitemtype_E_text = 'E-book';
        bookitemtype_P_text = 'Printed book';
    }


    //Parametrar från adminverktyg?

    // Hämta data från API och skapa HTML
    var request = new XMLHttpRequest();
    request.open("GET", endpoint, true);
    request.setRequestHeader("Content-type", "application/json");

    request.onload = function () {
        if (request.readyState == XMLHttpRequest.DONE && request.status == 200) {
            var response = JSON.parse(request.response);
            var booktype = "";
            var nroftitlestoshow;
            var template = "";
            if (window.$newbooks.custom_texts.START_TEXT !== '') {
                template +=`<h2>${window.$newbooks.custom_texts.START_TEXT}</h2>`
            }
            
            template +=`<div class='newbooks'>`;

            if (window.$newbooks.nroftitlestoshow < response.length) {
                nroftitlestoshow = window.$newbooks.nroftitlestoshow
            } else {
                nroftitlestoshow = response.length
            }
            for (i = 0; i < nroftitlestoshow; i++) {
                (response[i].booktype == "P") ? booktype = bookitemtype_P_text : booktype = bookitemtype_E_text;
                if (response[i].publicationdate >= window.$newbooks.min_publication_date) {
                    if (response[i].booktype == window.$newbooks.booktype || window.$newbooks.booktype == "all") {
                        template +=
                            `<div class="bookitem">
                                <div class="bookcover">`
                                if (response[i].coverurl && response[i].coverurl != `${window.$newbooks.nocoverurl}`) {
                                    template += `<img class="bookcoverimage" src="${response[i].coverurl}" alt="">`
                                } else {
                                    template += `<div class="shape">${response[i].title.replace('/', '').trim().substring(0,150)}</div>`
                                }  
                        template += 
                                `</div>
                                <div class="bookdata">
                                    <div class="bookitemtitle">
                                        <a target="_new" href="https://kth-ch.primo.exlibrisgroup.com/discovery/fulldisplay?vid=46KTH_INST:46KTH_VU1_L&docid=alma${response[i].mmsid}&lang=${window.$newbooks.lang}">
                                            ${response[i].title.replace('/', '').trim()}
                                        </a>
                                    </div>
                                    <!--div>
                                        <div>ISBN:</div> 
                                        <div>${response[i].isbnprimo ? response[i].isbnprimo : response[i].isbn}</div>
                                    </div>
                                    <div>
                                        <div>Date added:</div> 
                                        <div>${response[i].activationdate.substr(0, 10)}</div>
                                    </div-->
                                    <div>
                                        <span>${bookitempublishedtext} ${response[i].publicationdate}</span>
                                    </div>
                                    <div>
                                        <span>${booktype}</span>
                                    </div>
                                </div>
                            </div>`
                    }
                }
            }
            
            template += "</div>";

            // Hitta container som måste finnas på sidan som ska visa widgeten.
            var newbooksContainer = document.querySelector(".kthbnewbooks");

            if (newbooksContainer) {
                // Lägg in HTML på anropande sida.
                newbooksContainer.insertAdjacentHTML('afterbegin', template);
            }

        }
    };

    request.send();
}

// Klasser för pausknappens placering: center | left | right | inside-left | inside-right
// (inside = i det lediga utrymmet nere i hörnet av karusellen)
function kthbpausepositionclasses(position) {
    var match = /^(?:(inside)-)?(left|right)$/.exec(position || '');
    if (!match) return '';
    return (match[1] ? 'kthbpause--inside ' : '') + 'kthbpause--' + match[2];
}

function createbookcarousel(type) {

    var endpoint = `${window.$newbooks.api_endpoint}` + window.$newbooks.activationdate;
    var apiKey = '';

    //Språkanpassning
    if(window.$newbooks.lang == 'sv') {
        bookitempublishedtext = 'Utgiven: ';
        bookitemtype_E_text = 'E-bok';
        bookitemtype_P_text = 'Tryckt bok';
    } else {
        bookitempublishedtext = 'Published: ';
        bookitemtype_E_text = 'E-book';
        bookitemtype_P_text = 'Printed book';
    }

    //Parametrar från adminverktyg?

    // Hämta data från API och skapa HTML
    var request = new XMLHttpRequest();
    request.open("GET", endpoint, true);
    request.setRequestHeader("Content-type", "application/json");

    request.onload = function () {
        if (request.readyState == XMLHttpRequest.DONE && request.status == 200) {
            var response = JSON.parse(request.response);
            var booktype = "";
            var books = [];
            var image = "";
            var nroftitlestoshow;
            var template = "";
            if (window.$newbooks.custom_texts.START_TEXT !== '') {
                template +=`<h2>${window.$newbooks.custom_texts.START_TEXT}</h2>`
            }
            
            template +=`<div class='newbooks'>
                            <div id="bookshelf" class="kthbookshelf"></div>
                            ${window.$newbooks.pausebuttonstyle == 'none' ? '' : `<button type="button" id="kthbpause" class="kthbpause ${window.$newbooks.pausebuttonstyle == 'icon' ? 'kthbpause--icon' : ''} ${kthbpausepositionclasses(window.$newbooks.pausebuttonposition)}"></button>`}`;
                                    if (window.$newbooks.nroftitlestoshow < response.length) {
                                        nroftitlestoshow = window.$newbooks.nroftitlestoshow
                                    } else {
                                        nroftitlestoshow = response.length
                                    }
                                    for (i = 0; i < nroftitlestoshow; i++) {
                                        (response[i].booktype == "P") ? booktype = bookitemtype_P_text : booktype = bookitemtype_E_text;

                                        if (response[i].coverurl && response[i].coverurl != `${window.$newbooks.nocoverurl}`) {
                                            image = response[i].coverurl
                                        } else {
                                            image = ''//`https://apps.lib.kth.se/images/book.png?${response[i].i}`
                                        }
                                        books.push({
                                            link: `https://kth-ch.primo.exlibrisgroup.com/discovery/fulldisplay?vid=46KTH_INST:46KTH_VU1_L&docid=alma${response[i].mmsid}&lang=${window.$newbooks.lang}`,
                                            image: image,
                                            title: response[i].title.replace('/', '').trim().substring(0,150),
                                            description: booktype,
                                            target: "_new",
                                            authors: [ response[i].subject ]
                                        });
                                    }
                template += `</div>
                        </div>`
            // Hitta container som måste finnas på sidan som ska visa widgeten.
            var newbooksContainer = document.querySelector(".kthbnewbooks");

            if (newbooksContainer) {
                // Lägg in HTML på anropande sida.
                newbooksContainer.insertAdjacentHTML('afterbegin', template);
            }

            // Pausknapp (WCAG 2.2.2). Startar pausad om användaren valt minskad rörelse.
            window.$newbooks.paused = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            var pausebutton = document.getElementById('kthbpause');
            if (pausebutton) {
                updatepausebutton();
                pausebutton.addEventListener('click', function () {
                    window.$newbooks.paused = !window.$newbooks.paused;
                    updatepausebutton();
                    if (window.$newbooks.bookshelfobject) {
                        window.$newbooks.paused ? window.$newbooks.bookshelfobject.pause() : window.$newbooks.bookshelfobject.resume();
                    }
                });
            }

            //Sätt höjd på karusell beroende på bredd
            jQuery(".kthbookshelf").height(parseInt(jQuery(".kthbookshelf").width())/1.6)

            //Sätt storlek på font beroende på bredd på karusell
            if (parseInt(jQuery(".kthbookshelf").width()) < 200 ) {
                jQuery(".kthbookshelf").css('fontSize', 6);
            } else if (parseInt(jQuery(".kthbookshelf").width()) < 500 ) {
                jQuery(".kthbookshelf").css('fontSize', 9);
            } else {
                jQuery(".kthbookshelf").css('fontSize', parseInt(window.$newbooks.nocoverfontsize));
            }

            jQuery(".kthbookshelf").css('maxHeight', parseInt(window.$newbooks.maxshelfheight));

            window.$newbooks.books = books;
            carousel_load() 

        }
    };

    request.send();
    
}

function carousel_load() {
    jQuery.ajax({
        url: `${window.$newbooks.bookshelf_url}` ,
        dataType: 'script',
        cache: true,
        success: function() {
            window.$newbooks.bookarraystream = new VirtualBookshelf.ArrayStream(window.$newbooks.books)
            window.addEventListener('resize', function() {
                clearTimeout(resizeId);
                resizeId = setTimeout(doneResizing, 500);
            });
            carousel_start()
        }
    });
}

//Anpassa till ny storlek på browser
var resizeId;
function doneResizing(){
    var x = document.getElementById("bookshelf");
    //Sätt höjd på karusell beroende på bredd
    jQuery(".kthbookshelf").height(parseInt(jQuery(".kthbookshelf").width())/1.6)

    //Sätt storlek på font beroende på bredd på karusell items
    if (parseInt(jQuery(".kthbookshelf a").width()) < 80 ) {
        jQuery(".kthbookshelf").css('fontSize', 6);
    } else if (parseInt(jQuery(".kthbookshelf a").width()) < 150 ) {
        jQuery(".kthbookshelf").css('fontSize', 9);
    } else if (parseInt(jQuery(".kthbookshelf a").width()) < 250 ) {
        jQuery(".kthbookshelf").css('fontSize', 12);
    } else if (parseInt(jQuery(".kthbookshelf a").width()) < 400 ) {
        jQuery(".kthbookshelf").css('fontSize', 15);
    } else {
        jQuery(".kthbookshelf").css('fontSize', parseInt(window.$newbooks.nocoverfontsize));
    }
    //rensa listan
    x.innerHTML = "";
    //Kopiera den tomma listan men INTE de eventlisteners som finns
    x.replaceWith(x.cloneNode(true));
    //Starta om karusell
    carousel_start();
}

var KTHB_PAUSE_SVG = '<svg class="kthbpause-icon" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="2" width="3.5" height="12" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor"/></svg>';
var KTHB_PLAY_SVG = '<svg class="kthbpause-icon" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>';

function updatepausebutton() {
    var button = document.getElementById('kthbpause');
    if (!button) return;
    var sv = window.$newbooks.lang == 'sv';
    var paused = window.$newbooks.paused;
    var label = paused ? (sv ? 'Spela' : 'Play') : (sv ? 'Pausa' : 'Pause');
    var hidden = sv ? ' karusell' : ' carousel';
    button.innerHTML = (paused ? KTHB_PLAY_SVG : KTHB_PAUSE_SVG) + '<span class="kthbpause-text">' + label + '<span class="kthbpause-sr">' + hidden + '</span></span>';
}

function carousel_start() {
    if(window.$newbooks.carouseltype == 'carousel') {
        window.$newbooks.bookshelfobject = new VirtualBookshelf.Carousel('#bookshelf', {
            itemAspect: 0.8,
            perspective: 0.6,
            spacing: 1.15,
            tilt: -0.02,
            paused: window.$newbooks.paused,
            stream: window.$newbooks.bookarraystream
        });
    }
    if(window.$newbooks.carouseltype == 'train') {
        window.$newbooks.bookshelfobject = new VirtualBookshelf.Train('#bookshelf', {
            itemAspect: 0.7,
            spacing: 1.15,
            unfocusedScale: 0.6,
            stepInterval: window.$newbooks.stepInterval,
            stepDuration: window.$newbooks.stepDuration,
            paused: window.$newbooks.paused,
            stream: window.$newbooks.bookarraystream
        });
    }
}