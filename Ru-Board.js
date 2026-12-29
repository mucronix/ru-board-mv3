function __rbppExec(c) {
	document.dispatchEvent(new CustomEvent("rbpp-exec", {
		detail: String(c)
	}));
	/* main.js молча пишет ошибку выполнения в атрибут — выводим её в консоль */
	var d = document.documentElement,
		e = d && d.getAttribute("data-rbpp-err");
	if (e) {
		console.warn("Ru-Board++: ошибка кода на странице: " + e + "\n" + String(c).slice(0, 120));
		d.removeAttribute("data-rbpp-err")
	}
};
(function() {
	var C = HTMLAnchorElement.prototype.click;
	HTMLAnchorElement.prototype.click = function() {
		var h = this.getAttribute && this.getAttribute("href");
		if (h && /^javascript:/i.test(h)) {
			var self = this,
				code = h.replace(/^javascript:/i, ""),
				f = function(e) {
					e.preventDefault()
				};
			self.addEventListener("click", f, true);
			try {
				C.call(self)
			} finally {
				self.removeEventListener("click", f, true)
			};
			if (code && !/^\s*void\s*\(\s*0\s*\)\s*;?\s*$/i.test(code)) {
				try {
					__rbppExec(code)
				} catch (e) {}
			}
		} else {
			C.call(this)
		}
	}
})();

function __rbppRun(c) {
	var d = document.documentElement,
		k = "data-rbpp-err";
	d.removeAttribute(k);
	__rbppExec("(function(){\"use strict\";var l=localStorage,s=sessionStorage;\n" + c + "\n})()");
	var r = d.getAttribute(k);
	d.removeAttribute(k);
	return r
};
document.addEventListener("auxclick", function(a) {
	if (a.button !== 1) {
		return
	};
	var n = a.target;
	while (n && n.nodeType === 1 && !n.href) {
		n = n.parentNode
	};
	if (!n || n.nodeType !== 1) {
		return
	};
	var h = String(n.href || "");
	if (!/^javascript:/i.test(h)) {
		return
	};
	a.preventDefault();
	try {
		typeof n.onclick === "function" && n.onclick.call(n, a)
	} catch (x) {};
	try {
		typeof document.onclick === "function" && document.onclick.call(document, a)
	} catch (x) {}
}, true);
var sT = Date.now(),
	WHEEL;
typeof(acsst) == "undefined" && (acsst = []);
(function() {
	var l = localStorage,
		s = sessionStorage,
		Link, roe = "runtime",
		wgS = "";

	/* В старой копии данных фона (back) могли остаться вложенные копии — убрать их. Разобрать нельзя — не трогать:
	   ниже страница заменит её свежей копией от фона. */
	function fbkc() {
		if (!l.back || !/(^|\*\*)(backup|back|tback)\*/.test(l.back)) return;
		var a = rbbk(l.back);
		a.ok && (l.back = a.t)
	};
	try {
		fbkc()
	} catch (e) {};
	if (!l.tbg2) {
		chrome.storage.local.get("backup", function(v) {
			if (v.backup) {
				var t = JSON.parse(v.backup);
				Object.keys(t).forEach(function(k) {
					l[k] = t[k]
				});
				fbkc()
			}
		})
	};
	for (var i = 0; i < l.length; i++) {
		var a = l.key(i).match(/^ujs/);
		if (a) {
			var b = l[l.key(i)].match(/\/\/@name=style/);
			if (b) {
				acsst.push(l[l.key(i)].replace(b[0], ""))
			}
		}
	};
	try {
		if (location.href.match(/insert_tags|postfile\.ru|board.com\/board\//)) {
			return !1
		};
		if (location.href.match(/changepass\.ru/) && document.referrer.match(/changepass\.ru/)) {
			return !1
		};

		function g(e) {
			return document.getElementById(e)
		};

		function sd(a, b) {
			/* две копии расширения на странице: по имени элемента браузер отдаёт список, а не элемент */
			if (!a || !a.style) return;
			b === 1 && (b = "block");
			a.style.display = b ? b : "none"
		};

		function iB(a, b) {
			a.insertBefore(a.appendChild(b), a.childNodes[0])
		};
		/* На странице работает другая копия Ru-Board++. Сообщение одно на страницу, не во фреймах, закрывается щелчком.
		   Стиль у элемента свой: #dalert занят сообщениями другой копии. */
		function f2cm() {
			if (window.top != window || g("rb2c")) return;
			var d = document.createElement("div");
			d.setAttribute("id", "rb2c");
			d.setAttribute("title", "Закрыть сообщение");
			d.style.cssText = "position:fixed!important;top:10px!important;left:50%!important;transform:translateX(-50%)!important;z-index:2147483647!important;max-width:80%!important;padding:12px 20px!important;background:#b00000!important;color:#fff!important;font:bold 15px/20px Verdana,Arial,sans-serif!important;text-align:center!important;border:2px solid #fff!important;cursor:pointer!important";
			d.textContent = "Включены две копии Ru-Board++. Оставьте одну на странице расширений и обновите страницу";
			d.onclick = function() {
				d.style.setProperty("display", "none", "important")
			};
			document.documentElement.appendChild(d)
		};

		/* Любая версия первым делом вставляет #dalert рядом с head и body. Он уже есть — другая копия запустилась раньше:
		   вернуть true, наша не запускается. Нет — первые 10 секунд после загрузки следим, не легла ли другая поверх. */
		function f2c() {
			var d = g("dalert"),
				n = 0;
			if (d && d.parentNode == document.documentElement) {
				f2cm();
				return !0
			};
			var T = setInterval(function() {
				if (document.readyState == "loading") return;
				if (document.querySelectorAll("#pgour").length > 1 || document.querySelectorAll("#cop").length > 1 || document.querySelectorAll("#tcss").length > 1) {
					clearInterval(T);
					f2cm()
				} else if (++n > 20) {
					clearInterval(T)
				}
			}, 500);
			return !1
		};
		if (f2c()) return !1;
		/* Страница 429 (слишком много запросов): вернуть true — расширение её не трогает: разбирать нечего, а его
		   запросы только продлили бы отказ. Проверка стоит до вставки своих элементов в страницу.
		   Галочка «Перезагружать страницу при ошибке 429» добавляет сообщение и перезагрузку, не во фреймах.
		   Перезагружаются только страницы чтения (список форумов, раздел, тема): формы форум отправляет на другие
		   адреса (post.cgi, profile.cgi, …), отличить там GET от POST нельзя. */
		function f429() {
			var n = performance.getEntriesByType("navigation")[0],
				st = n && n.responseStatus,
				k = "rl429&" + location.href.split("#")[0],
				m = "Форум ответил: 429, слишком много запросов. ";
			if (st != 429) {
				l.rl429 == "true" && window.top == window && st >= 200 && st < 400 && rss(k);
				return !1
			};
			if (l.rl429 != "true" || window.top != window) return !0;
			var d = document.createElement("div");
			d.setAttribute("id", "dalert");
			iB(document.documentElement, d);
			var c = +s[k] || 0,
				w = [[4, 10], [10, 20], [20, 40]][c];
			if (!/^https?:\/\/[^\/]+\/((board|forum|topic)\.cgi)?([?#]|$)/.test(location.href)) {
				falert(m + "Эта страница сама не перезагружается: она могла быть открыта отправкой формы.", 0)
			} else if (!w) {
				falert(m + "Три перезагрузки не помогли, подождите и обновите страницу сами.", 0)
			} else {
				/* время случайное, чтобы пачка вкладок не перезагрузилась разом */
				var e = Date.now() + 1E3 * (w[0] + Math.random() * (w[1] - w[0])),
					t = function() {
						var a = Math.ceil((e - Date.now()) / 1E3);
						if (a > 0) {
							falert(m + "Перезагрузка через " + a + " сек. (попытка " + (c + 1) + " из 3)", 0);
							return
						};
						clearInterval(T);
						s[k] = c + 1;
						location.reload()
					},
					T = setInterval(t, 500);
				t()
			};
			return !0
		};
		if (f429()) return !1;
		var f = document.documentElement,
			d = document.createElement("canvas");
		d.setAttribute("id", "canvas");
		iB(f, d);
		d = document.createElement("div");
		d.setAttribute("id", "media");
		iB(f, d);
		d = document.createElement("div");
		d.setAttribute("id", "mediaR");
		iB(f, d);
		d = document.createElement("div");
		d.setAttribute("id", "bg");
		iB(f, d);
		d = document.createElement("div");
		d.setAttribute("id", "bg2");
		l.tbg2 = "<p>RU-BOARD++<br><span style='font-size: 70px'>версия " + chrome.runtime.getManifest().version + "</span></p>";
		d.innerHTML = l.tbg2;
		iB(f, d);
		if (l.logo == "true" || s.scv) {
			sd(d, 1)
		};
		var e = document.createElement("div");
		e.setAttribute("id", "dalert");
		iB(f, e);
		d = document.createElement("style");
		e = document.createElement("style");
		var c = document.createTextNode("");
		d.setAttribute("type", "text/css");
		d.setAttribute("id", "tcss");
		d.appendChild(c);
		iB(f, d);
		e.setAttribute("type", "text/css");
		e.setAttribute("id", "acss");
		e.appendChild(c);
		iB(f, e);

		function wstyle(c) {
			l.css && (c += l.css);
			g("tcss").textContent = c;
			g("acss").textContent = acsst[l.acss]
		};

		function tstyle(d) {
			var c = "",
				b, a = l.bbg;
			l.ncb == "true" && (c += "input[type=checkbox], input[type=radio]{-webkit-appearance:auto!important;appearance:auto!important;height:auto!important;width:auto!important;background:none!important;border:0!important;border-radius:0!important}input[type=checkbox]:after, input[type=radio]:after{display:none!important}");
			l.gnav == "true" && (c += "#first, #prev, #next, #lastp{background:linear-gradient(#e4e4e4, #d4d4d4)!important;color:#444!important}#first:hover, #prev:hover, #next:hover, #lastp:hover{background:linear-gradient(#fafafa, #ccc)!important;color:#000!important}");
			/* Без галочки gnav кнопки страниц фиолетовые и синие (Ru-Board.css), а общий цвет текста кнопок там тёмный. На стилях 4–6
			   у кнопок свой фон; цвета кнопок, выбранные в настройках, главнее. */
			l.gnav != "true" && !a && !l.bcol && !(+l.acss > 3) && (c += "#first, #prev, #next, #lastp{color:#fff!important}#first:hover, #prev:hover{color:#551a8b!important}#next:hover, #lastp:hover{color:#004bc0!important}");
			if (a) {
				c += "input[type=submit], a img, a.tpc:visited, a.tpc:link, input.button {background: linear-gradient(to bottom, rgba(250,250,250,.3) 1%, rgba(50,50,50,.2) 10%)!important;background-color: " + a + "!important}input[type=submit]:hover, a img:hover, a.tpc:hover, input.button:hover {background:linear-gradient(to bottom, rgba(255,255,255,.3) 10%, rgba(0,0,0,.2) 60%, rgba(255,255,155,1) 100%)!important;background-color: " + a + "!important;border: solid 1px #00f;transition: .1s}input[type=submit]:active, a img:active, a.tpc:active {background:linear-gradient(to bottom, rgba(0,0,0,.3) 10%, rgba(255,255,255,.3) 100%);background-color: " + a + "}"
			};
			a = l.ntr;
			a && (c += "table *, table {border-radius: " + a + "px!important}");
			a = l.bcol;
			a && (c += "input[type=submit], a img, a.tpc:visited, a.tpc:link, input.button {color: " + a + "!important}");
			a = l.cbg;
			a && (c += "body {background: " + a + "}");
			a = l.ctb;
			a && (c += "table {background: linear-gradient(rgba(0,0,0,.3), #e4e4e4, rgba(0,0,0,.3))} form table, .tb, .tb table {background: " + a + "!important}");
			a = l.ctd;
			a && (c += ".tb > tbody > tr > td, #fpost > tr > td {background: " + a + "}");
			a = l.ntd;
			if (a) {
				c += "td {border: solid " + a + "px #777}";
				if (+a > 0) {
					c += "div.blp {border-bottom: solid " + (+a + 1) + "px #777}"
				} else {
					c += "div.blp {border-bottom: solid " + a + " #777}"
				}
			};
			a = l.ntb;
			a && (c += "table {box-shadow: 0 0 1px " + a + "px #616161!important}");
			a = l.datsg1;
			b = l.datsg2;
			a && b && (c += "td, .poster, .dats, .dats2, #pt1, .sh1, .sh2, td.small, form td {background: linear-gradient(to bottom, " + a + ", " + b + ")}");
			a = l.blg1;
			b = l.blg2;
			if (a && b) {
				c += ".bottomline {background: linear-gradient(to bottom, " + a + ", " + b + ")!important} td[bgcolor] div.blp {background: linear-gradient(to bottom, " + b + ", " + a + ")}"
			};
			a = l.bstb;
			a && (c += ".tb {box-shadow: 0px 0px " + a + "px -1px #000!important}");
			a = l.tcol;
			a && (c += ".dats, .tpc, span .small, .mini, .m {color: " + a + "!important}");
			a = l.acol;
			if (a) {
				c += ".dats a:link, .poster a:link, .dats a:active, .poster a:active, .dats a:visited, .poster a:visited {color: " + a + "!important} .dats a:hover, .poster a:hover {color: #ff0!important}"
			};
			a = l.cap;
			a && (c += ".post * a:link, .post * a:active, .post * a:visited {color: " + a + "!important} .post * a:hover {color: #ff0!important}");
			if (l.out == "true") {
				c += ".tb {transition: transform .4s ease-in-out,opacity .4s linear;transform: scale(.7)}.tb:hover {transform: scale(1)}"
			};
			if (l.opac == "true") {
				c += ".tb {transition: opacity .4s linear,transform .4s ease-in-out;opacity: .7}.tb:hover {opacity: 1}"
			};
			if (d == "Ответить") {
				c += "#fpost {z-index: 89;position: fixed;border-radius: 2px!important;top: 50%;left: 50%;margin-right: -50%;transform: translate(-50%, -50%)}"
			} else {
				c += "#fpost {position: relative;border-radius: 0;box-shadow: none!important;top: auto;left: auto;margin-right: auto;transform: none;border: solid 1px #777}"
			};
			if (d) {
				c += "#hid_iframe {position:fixed!important;left:25%!important;top: 25%!important;width:50%!important;height:50%!important}#my_prompt {position:fixed!important;left:35%!important;top: 70%!important}#tags_panel {position: fixed!important;top: 35%!important;left: 15%!important}"
			} else {
				c += "#hid_iframe {position:absolute;left:40%;top: 20%}#my_prompt {position:absolute;left:40%;top: 20%}"
			};
			s.scv ? c += "body {overflow: hidden}" : c += "body {overflow: auto}";
			if (l.nbp0c == "true") {
				c += "#nbpanel0:hover {left: -550px;padding-right: 2px}#nbpanel0 {left: -550px;padding-right: 0}"
			} else {
				g("nbpanel0") && (g("nbpanel0").style.left = "");
				c += "#nbpanel0:hover {left: -10px}"
			};
			l.stb && (c += "::selection, #copt {background: " + l.stb + "}");
			l.stc && (c += "::selection, body #copt {color: " + l.stc + "}");
			l.cv && (c += ".tb .post, .tb td.tpc {background: " + l.cv.split(",")[0] + ";color: " + l.cv.split(",")[1] + "}");
			l.nosing == "true" && (c += ".sing {display: none}");
			l.noav == "true" && (c += ".tb td.dats img {display: none}");
			l.acss || (l.acss = 0);
			l.bto == "true" && (c += ".blp a.tpc, span.tpc {opacity: " + (l.btov || .2) + "}.blp {color: transparent;text-shadow: none}.blp:hover {color: inherit;text-shadow: inherit;transition: .3s}.blp:hover a.tpc, .tb .bottomline:hover * {opacity: 1;transition: .3s}");
			wstyle(c);
			c = null
		};
		tstyle();
		l.blt && (g("bg").style.opacity = l.blt) || (l.blt = 0);
		if (!l.smh || l.smh == "") {
			l.smh = "http://smilies.ru-board.com/index.cgi?action=smile"
		};
		if (!l.imgh || l.imgh == "") {
			l.imgh = "http://jpegshare.net/"
		};
		l.sms || (l.sms = "[]");
		l.iqm || (l.iqm = !0);
		l.bgour || (l.bgour = 3);

		function pN(a, n) {
			for (var i = 0; i < n; i++) {
				a = a.parentNode
			};
			return a
		};
		var oinj = {
			f0: function f0(a) {
				return document.getElementById(a)
			},
			f1: function f1(a) {
				return (a = document.cookie.match("(^|;) ?" + a + "=([^;]*)(;|$)")) ? unescape(a[2]) : "нет данных"
			},
			f2: function f2() {
				for (var i = 0, a = document.querySelectorAll(".post"); i < a.length; i++) {
					a[i].parentNode.innerHTML = a[i].parentNode.innerHTML.replace(/(.*?)(<span.*?)/, "<div class=blp>$1</div>$2")
				}
			},
			f3: function f3() {
				for (var i = 0, a = document.querySelectorAll(".post"), b = f1("amembernamecookie"); i < a.length; i++) {
					a[i].innerHTML = a[i].innerHTML.replace(RegExp(b, "gi"), "<span class='red'>" + b + "</span>")
				};
				var c = RegExp("%3Cspan%20class.+?span%3E|<span class.+?span>", "gi");
				i = 0;
				for (a = document.querySelectorAll("img[src*='span class']"); i < a.length; i++) {
					a[i].src = a[i].src.replace(c, b)
				};
				i = 0;
				for (a = document.querySelectorAll("a[href*='span class']"); i < a.length; i++) {
					a[i].href = a[i].href.replace(c, b).replace(c, b)
				}
			},
			f4: function f4() {
				f0("hr").appendChild(f0("post").parentNode.cloneNode(!0));
				f0("post").setAttribute("id", "post0");
				f0("post0").setAttribute("cols", "105");
				f0("hr").firstChild.innerHTML = "<div id='sms'></div><input id='htp' type='number' value='" + (localStorage["htp"] || 320) + "' min='20' max='" + (window.innerHeight - 380) + sessionStorage["txt3"] + f0("hr").firstChild.innerHTML
			},
			f5: function f5() {
				if (localStorage["sms"]) {
					var a = JSON.parse(localStorage["sms"]),
						b = "";
					for (var i = 0; i < a.length; i++) {
						b += a[i]
					};
					f0("tsms").innerHTML = "<div id='imgs'>" + localStorage["asms"] + "</div>";
					if (b != "" && f0("sms")) {
						f0("sms").innerHTML = "<div>" + b + "</div><a class='tpc' id='dsms' title='удалить последний смайлик' href='javascript:void(0)'>x</a>";
						f0("dsms").onclick = f8
					}
				}
			},
			f6: function f6() {
				var b = document.createElement("div");
				b = document.createElement("div");
				b.setAttribute("id", "dmm");
				document.body.appendChild(b);
				for (var i = 0, a = document.querySelectorAll(".pusto>a"); i < a.length; i++) {
					b = document.createElement("div");
					b.setAttribute("id", "mm" + [i]);
					f0("dmm").appendChild(b);
					a[i].setAttribute("data", "mm" + [i]);
					a[i].text == " " && (a[i].text = "*");
					a[i].onclick = function(e) {
						if (!e.ctrlKey && e.which == 1 && localStorage["prep"] == "true") {
							e.preventDefault();
							var a = this.parentNode.querySelector(".more"),
								b = f0(this.getAttribute("data")),
								c = this.href,
								c1 = location.href.match("&bm=1") ? c.replace("&topic", "&bm=1&topic") : c,
								c1lh = c1.split("#")[0] == location.href.split("#")[0],
								d = c.split("#")[1] > 0 ? c.split("#")[1] - 1 : 0;
							d = c.match(/limit=(\d*)/) && c.match(/limit=(\d*)/)[1] > 0 ? c.match(/limit=(\d*)/)[1] - 1 : d;
							if (!a) {
								a = document.createElement("div");
								a.setAttribute("class", "more");
								this.parentNode.appendChild(a);
								if (b.innerHTML == "") {
									a.innerHTML = "<img src='" + load.src + "'>";
									var xhr = new XMLHttpRequest();
									xhr.responseType = "document";
									xhr.onreadystatechange = function() {
										if (xhr.readyState == 4) {
											if (xhr.status == 200) {
												var e = xhr.responseXML.body.querySelectorAll(".post"),
													e1 = xhr.responseXML.body.querySelectorAll(".tb"),
													e2, e3, e0 = "",
													f;
												if (e.length > 0) {
													if (d > e.length) {
														e0 = "<p class='red'>Ошибка!<br>Пост не найден, проверьте ссылку!</p>" + c
													} else {
														e2 = e1[d].querySelector(".dats .m") || e1[d].querySelector(".dats").firstChild;
														e3 = e1[d].querySelector("span.tpc");
														f = e[d].querySelector(".sing");
														f && f.remove();
														e3.innerHTML = "<a href='profile.cgi?action=show&member=" + e2.innerText + "' target='_blank'>" + e2.innerText + "</a>" + " - " + e3.innerText.match(/Отправлено.*/);
														e0 = "<p class='tpm'>" + xhr.responseXML.title.match(/(.+)\s::/)[1] + " - <a " + (c1lh ? "style='color:#080!important'" : "") + " href='" + c1 + "'>(пост)</a><br>" + e3.outerHTML + "</p><br>" + e[d].innerHTML.replace(/<br>$/, "");
													}
												};
												b.innerHTML = e0;
												a.innerHTML = b.innerHTML != "" ? b.innerHTML : xhr.responseXML.body.innerHTML;
												xhr = null
											}
										}
									};
									xhr.open("GET", c, !0);
									xhr.send()
								} else {
									a.innerHTML = b.innerHTML
								};
								a.style.display = "block";
								c1lh && !!c.match("#") && document.querySelectorAll(".tb")[c.split("#")[1] - 1].querySelector("td").setAttribute("tbvis", "")
							} else {
								a.remove();
								c1lh && !!c.match("#") && document.querySelectorAll(".tb")[c.split("#")[1] - 1].querySelector("td").removeAttribute("tbvis")
							}
						}
					}
				}
			},
			f7: function f7() {
				var a = document.querySelector("textarea[name='post']") || document.querySelector("textarea[name='message']");
				b = document.createElement("div");
				b.setAttribute("id", "tsms");
				if (a) {
					a = a.parentNode.parentNode.firstChild.appendChild(b);
					f5()
				};
				b = document.createElement("div");
				b.setAttribute("id", "bfont");
				b.innerHTML = "<b><span id='sft'></span></b><br><br><div id='fpr'></div><select id='fsr' required><option value='Verdana'>Выберите шрифт</option></select><br><input id=fin type='text'><br><input type='submit' value='Выбрать' id='fuso'><input type='submit' value='Закрыть' id='fclo' data='bfont'>";
				document.body.appendChild(b);
				b = document.createElement("div");
				b.setAttribute("id", "bss");
				b.innerHTML = "<b><span id='sft'>Специальные символы</span></b><br><br><div id='dss'></div><br><input type='submit' value='Закрыть' id='fcss' data='bss'>";
				document.body.appendChild(b);
				var f = "Arial,Comic Sans MS,Courier,Geneva,Georgia,Impact,Monotype Corsiva,PT serif,Symbol,Tahoma,Techno,Times New Roman,Trebuchet MS,Verdana,Webdings".split(","),
					o = "";
				for (var i = 0; i < f.length; i++) {
					o += "<option value='" + f[i] + "'>" + f[i] + "</option>"
				};
				f0("fsr").innerHTML += o;
				f = "→,↑,↓,✖,📄,©,®,™,•,«,»,‹,›,°,‡,‰,¤,€,¶,§,±,†,·,„,“,”,…,—,¦,¬".split(",");
				o = "";
				for (var i = 0; i < f.length; i++) {
					o += "<input class='tag3' type='submit' value='" + f[i] + "'>"
				};
				f0("dss").innerHTML += o + "<br><input class='tag3' type='submit' value='[list][*][/list]'><input class='tag3' type='submit' value='[*]'>"
			},
			f8: function f8() {
				if (localStorage["sms"] && localStorage["sms"] != "[]") {
					var a = JSON.parse(localStorage["sms"]);
					a.splice(-1, 1);
					localStorage["sms"] = JSON.stringify(a);
					f5()
				}
			}
		};
		Object.keys(oinj).forEach(function(i) {
			finj(oinj[i])
		});
		oinj = null;
		sessionStorage["txt3"] = txt[2];

		function finj(a) {
			__rbppExec(a)
		};

		function nsc() {
			rss("iscv");
			var ns = document.createElement("script");
			ns.type = "text/javascript";
			ns.src = chrome.runtime.getURL("iscv.js");
			document.head.appendChild(ns);
			ns.remove()
		};

		function fres() {
			var p = "4px 10px 5px",
				wi = window.innerHeight,
				a = panel.getElementsByTagName("a"),
				up = updown.style;
			wi < 675 && (p = "2px 10px 2px") || (up.right = "0");
			wi < 565 && (up.right = "45px", p = "2px 10px 2px") || (up.right = "0");
			wi < 500 && (p = "1px 10px 1px");
			if (wi < 470) {
				p = "0px 10px 0px";
				for (var i = 0; i < a.length; i++) {
					a[i].style.margin = "0"
				}
			} else {
				for (var i = 0; i < a.length; i++) {
					a[i].style.margin = "1px";
					if ("sscv,QWERTY,clrpost".match(a[i].id)) {
						a[i].style.marginBottom = "20px"
					}
				}
			};
			for (var i = 0; i < a.length; i++) {
				a[i].style.padding = p
			}
		};

		function falert(c, t, e) {
			var d = g("dalert"),
				f = 500;
			d.innerHTML = c;
			sd(d, 1);
			d.setAttribute("data", c);
			d.style.background = (e) ? "rgba(255, 0, 0, .4)" : "rgba(0, 10, 30, .4)";
			if (t != 0) {
				var a = setInterval(function() {
					sd(d, 1);
					t = t - f;
					if (t < f) {
						clearInterval(a);
						sd(d)
					};
					if (d.getAttribute("data") != c) {
						clearInterval(a)
					}
				}, f)
			}
		};

		function rls() {
			var a = arguments;
			for (var i = 0; i < a.length; i++) {
				localStorage.removeItem(a[i])
			}
		};

		function rss(a) {
			sessionStorage.removeItem(a)
		};

		function g_c(a) {
			return (a = document.cookie.match("(^|;) ?" + a + "=([^;]*)(;|$)")) ? unescape(a[2]) : "нет данных"
		};

		function set_cookie(a, e, b, f, g, c, d, h) {
			a = a + "=" + escape(e);
			b && (a += "; expires=" + (new Date(b, f, g)).toGMTString());
			c && (a += "; path=" + escape(c));
			d && (a += "; domain=" + escape(d));
			h && (a += "; secure");
			document.cookie = a
		};
		l.bl || (l.bl = "");
		l.wl || (l.wl = "");
		l.ttime || (l.ttime = "30");
		l.sud || (l.sud = 1);

		function hbl() {
			var t = document.getElementsByClassName("post");
			for (var i = 0; i < t.length; i++) {
				var n = pN(t[i], 3).querySelector(".m"),
					x1 = document.querySelectorAll(".ign");
				n = n.childNodes[0].innerText || n.childNodes[1].innerText;
				if (!l.bl.match(n)) {
					sd(t[i], "initial");
					sd(x1[i])
				} else {
					sd(t[i]);
					sd(x1[i], 1)
				}
			}
		};

		function fwl() {
			if (l.ifrd != "true") {
				return
			};
			var t = document.querySelectorAll(".m");
			for (var i = 0; i < t.length; i++) {
				var e = t[i],
					b = pN(t[i], 1).querySelector(".tpc#frd"),
					n = e.href.match(/'(.*?)'/)[1];
				if (!l.wl.match(n)) {
					b.removeAttribute("frd")
				} else {
					b.setAttribute("frd", "")
				}
			}
		};

		function fpiu() {
			var t = document.querySelectorAll(".m");
			for (var i = 0; i < t.length; i++) {
				var e = pN(t[i], 1),
					q = e ? e.querySelector("#piu") : null,
					s = e ? e.querySelector(".status") : null;
				if (!q || !s) continue;
				var n = l["status&" + q.title.split("\n")[0]];
				s.innerHTML = n ? (n.match(/<.*>/) ? n : bbto(n)) : "";
				s.style.display = n ? "block" : "none"
			}
		};

		function rup() {
			if (l.login && l.up && l.up != "нет данных") {
				var nd = new Date;
				if (l.dup) {
					document.cookie = "apasswordcookie=" + l.up;
					chrome[roe].sendMessage({
						load: Date.now()
					})
				} else {
					set_cookie("apasswordcookie", l.up, nd.getFullYear() + 10, nd.getMonth() + 1, nd.getDate())
				}
			}
		};

		function rul() {
			var log = g_c("amembernamecookie");
			if (l.login && (!log || log == "нет данных") && l.ul && l.ul != "нет данных") {
				var nd = new Date;
				set_cookie("amembernamecookie", l.ul, nd.getFullYear() + 10, nd.getMonth() + 1, nd.getDate())
			}
		};

		/* Размер страницы темы (20/21) — признак темы: хранится по теме в "sx&<forum>&<topic>",
		   также берётся из записи темы (третье поле, его пишет страница «Закладки»).
		   Запрос start=99999 — только на topic.cgi и только для темы, где размер неизвестен. */
		function fsxg(f, t) {
			var v = l["sx&" + f + "&" + t];
			if (v == "20" || v == "21") return v;
			var r = [l["data&" + f + "&" + t], l[f + "&topic=" + t]];
			for (var i = 0; i < r.length; i++) {
				var p = r[i] ? r[i].split(",") : [];
				if (p.length == 3 && (p[2] == "20" || p[2] == "21")) return p[2]
			};
			return ""
		};

		/* Запись темы «флаг,дата[,размер]»: размер (20/21) берётся из прежней записи o и сохраняется
		   только вместе с датой; даты нет — «флаг,» */
		function frec(k, d, o) {
			var z = String(o || "").split(",")[2];
			return k + "," + (/\d/.test(d) ? d + (z == "20" || z == "21" ? "," + z : "") : "")
		};

		/* Выравнивание start на начало страницы (шаг форума — всегда 20, и при 20, и при 21 посте).
		   Пост №n на странице, начатой с невыровненного st, — это пост №(n + st % 20) на странице
		   st - st % 20; если номер вышел за размер страницы sz — это следующая страница.
		   Возвращает [start, номер поста]. */
		function fsal(st, n, sz) {
			st = +st || 0;
			n = +n || 0;
			var sh = st % 20,
				p = st - sh,
				k = n + sh;
			if (sh && k > (+sz || 21)) {
				p += 20;
				k -= 20
			};
			return [p, k]
		};

		/* Разовая починка (1.6.25): записи о прочитанном с невыровненным start — выровнять.
		   Перед правкой — копия затронутых записей в "bk.align"; после — отметка "fix.align". */
		function fstal() {
			var re = /^(?:last&(\d+)&)?(\d+)&start$/,
				o = {},
				n = 0;
			for (var i = 0; i < l.length; i++) {
				var k = l.key(i),
					v = k && re.test(k) ? String(l[k]).split(",") : [];
				if (v.length > 1 && /^\d+$/.test(v[0]) && +v[0] % 20) {
					o[k] = l[k];
					n++
				}
			};
			if (n) {
				try {
					l["bk.align"] = JSON.stringify({
						d: new Date().toISOString(),
						v: "1.6.25",
						r: o
					})
				} catch (e) {
					return
				};
				for (var k in o) {
					var m = k.match(re),
						v = o[k].split(","),
						f = m[1];
					for (var j = 0; !f && j < l.length; j++) {
						var q = (l.key(j) || "").match(/^last&(\d+)&(\d+)&start$/);
						q && q[2] == m[2] && (f = q[1])
					};
					var w = fsal(v[0], v[1], f ? fsxg(f, m[2]) : "");
					v[0] = w[0];
					v[1] = w[1];
					m[1] && v.length > 3 && (v[3] = w[0] / 20 + 1);
					l[k] = v.join(",")
				}
			};
			l["fix.align"] = "1"
		};

		function sxr() {
			s.pt = 0;
			rul();
			rup();
			var t = location.href.match(/forum=(\d+).*?[?&]topic=(\d+)/);
			if (!t) return;
			var k = "sx&" + t[1] + "&" + t[2],
				v = fsxg(t[1], t[2]);
			if (v) {
				s.sxr = v;
				return
			};
			if (!location.href.match(/\/topic\.cgi\?/)) return;
			/* в s.sxr мог остаться размер прошлой темы этой вкладки */
			rss("sxr");

			function q() {
				if (!location.href.match("limit=") && document.querySelectorAll(".post").length == 21) {
					l[k] = s.sxr = 21;
					return
				};
				/* 20 постов на странице, после которой есть следующая, — размер 20. На start=0 не годится: там 20 постов
				   и в темах с размером 21 */
				var c = location.href.match(/[?&]start=(\d+)/),
					b = document.querySelectorAll(".small b")[0],
					x = b && b.nextElementSibling;
				c = c ? +c[1] : 0;
				x = x && (x.href || "").match(/[?&]topic=(\d+).*?&start=(\d+)/);
				if (c > 0 && c % 20 == 0 && x && x[1] == t[2] && +x[2] == c + 20 && !location.href.match("limit=") && document.querySelectorAll(".post").length == 20) {
					l[k] = s.sxr = 20;
					return
				};
				if (sxw(t[1] + "&" + t[2])) return;
				var xhr = new XMLHttpRequest();
				xhr.onreadystatechange = function() {
					if (xhr.readyState == 4) {
						if (xhr.status == 200) {
							l[k] = s.sxr = (xhr.responseText.match(/class=post/gi)) ? 21 : 20;
							xhr = null
						} else {
							xhr.status == 429 && sxw(t[1] + "&" + t[2], 1)
						}
					}
				};
				xhr.open("GET", location.href.match(/.*topic=\d*/) + "&start=99999", !0);
				xhr.send()
			};
			document.readyState == "loading" ? document.addEventListener("DOMContentLoaded", q) : q()
		};

		/* Форум ответил 429 на start=99999: 10 минут не спрашивать размер этой темы. Одна запись на все вкладки:
		   {"форум&тема": время ответа}. set — записать, без него — узнать, идёт ли пауза */
		function sxw(t, set) {
			var o = {},
				n = Date.now();
			try {
				o = JSON.parse(l.sx429 || "{}") || {}
			} catch (e) {};
			for (var i in o) {
				n - o[i] < 6E5 && n >= o[i] || delete o[i]
			};
			if (set) {
				o[t] = n;
				l.sx429 = JSON.stringify(o)
			};
			return !!o[t]
		};

		function fzoom(a) {
			if (a.firstChild.tagName == "IMG") {
				a.style.pointerEvents = "auto";
				a = a.firstChild;
				a.style.cursor = "zoom-out";
				falert("Текущий размер: " + a.naturalWidth + " x " + a.naturalHeight, 2E3);
				a.onclick = function() {
					if (a.style.cursor == "zoom-out") {
						a.style.width = "100%";
						a.style.cursor = "zoom-in";
						falert("Текущий размер: " + a.offsetWidth + " x " + a.offsetHeight, 2E3)
					} else {
						a.style.width = "auto";
						a.style.cursor = "zoom-out";
						falert("Текущий размер: " + a.naturalWidth + " x " + a.naturalHeight, 2E3)
					}
				}
			}
		};

		function fmedia(a) {
			mpic.style.opacity = 0;
			sd(media, 1);
			media.style.opacity = 1;
			sd(load, 1);
			media.style.pointerEvents = "auto";
			mpic.style.pointerEvents = "auto";
			if (a) {
				mpic.style.opacity = 1;
				sd(load);
				mpic.style.marginTop = (window.innerHeight - mpic.offsetHeight) / 2 + "px"
			} else {
				mpic.onload = function() {
					if (mpic.naturalWidth > media.offsetWidth) {
						fzoom(g("media"))
					};
					mpic.style.opacity = 1;
					sd(load);
					var mo = mpic.offsetHeight;
					if (mo) {
						if (mo < window.innerHeight) {
							mpic.style.marginTop = (window.innerHeight - mo) / 2 + "px"
						}
					}
				}
			}
		};

		function fascii(a) {
			var res = [],
				i, len = a.length,
				b, c;
			for (i = 0; i < len; i += 1) {
				c = a.charCodeAt(i);
				if (a[i].match(/[\u00a0\u21161\x20-\x7E\xA4\xA6\xA7\xA9\xAB-\xAE\xB0\xB1\xB5-\xB7\xBB\u0401-\u040C\u040E-\u044F\u0451-\u045F\u2013\u2014\u2018\u2019\u201A\u201C\u201E\u2020-\u2022\u2026\u2030\u2039\u203A\u2122]*/g)[0] == "" && c > 127) {
					c = c.toString(16);
					b = c.length;
					if (b < 4) {
						c = (new Array(5 - b)).join("0") + c
					};
					res.push("\\u" + c)
				} else {
					res.push(a.charAt(i))
				}
			};
			return res.join("")
		};

		function bbto(a) {
			var b = "cellpadding=3 cellspacing=0 bgcolor=#FFFFFF width=75% border=1 bordercolor=#EEEEEE",
				c = "</td></tr></tbody></table>",
				d = "><tbody><tr class=lgf><td>",
				e = a.match(/\[no\][^]*?\[\/no\]/g);
			if (e) {
				for (var i = 0; i < e.length; i++) {
					var f = e[i].replace(/\[/g, "<").replace(/\]/g, ">");
					a = a.replace(e[i], f)
				}
			};
			a = a.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
			a = a.replace(/(\=)?(?:(?:ftp|https?):\/\/|(www\.))[^\]\s]+(?=\[\/#|\[\/m|\[\/q|\s|$)/gi, function($0, $1, $2) {
				return $1 ? $0 : "<a href='" + ($2 ? 'http://' : '') + $0 + "'>" + $0 + "</a>"
			});
			a = a.split("\n").join("<br>\n");
			a = a.replace(/\s\s/g, " &nbsp;");
			a = a.replace(/\[#\]([^]*?)\[\/#\]/g, "<div title='скрытый текст' class='ht'>$1</div>");
			a = a.replace(/\[(more(=|)(.*?))\]/gi, "<div class='dmr'><span>$3</span><div class='more'>").replace(/\[\/more\]/gi, "</div></div>");
			a = a.replace(/\[table\]/gi, "<table " + b + d).replace(/\[\/table\]/gi, c);
			a = a.replace(/\[tr\]/gi, "</tr><tr class=lgf><td>");
			a = a.replace(/\[tab\]/gi, "<td>");
			a = a.replace(/\[q\]/gi, "<br><small><b q>Цитата:</b></small><table " + b + d).replace(/\[\/q\]/gi, c);
			a = a.replace(/\[quote\]/gi, "<br><small><b q>Цитата:</b></small><table " + b + d).replace(/\[\/quote\]/gi, c);
			a = a.replace(/\[code\]/gi, "<br><small><b>Код:</b></small><table " + b + d).replace(/\[\/code\]/gi, c);
			a = a.replace(/\[img\](.*?)\[\/img\]/gi, "<img src='$1'>");
			a = a.replace(/\[email=(.*?)\](.*?)\[\/email\]/gi, "<a href='$1'>$2</a>");
			a = a.replace(/\[email\](.*?)\[\/email\]/gi, "<a href='$1'>$1</a>");
			a = a.replace(/\[url="(.*?)"\]([^]*?)\[\/url\]/gi, "<a href='$1'>$2</a>");
			a = a.replace(/\[url=(.*?)\]([^]*?)\[\/url\]/gi, "<a href='$1'>$2</a>");
			a = a.replace(/\[url\]([^]*?)\[\/url\]/gi, "<a href='$1'>$1</a>");
			a = a.replace(/\[color=(.*?)\]/gi, "<font color='$1'>").replace(/\[\/color\]/gi, "</font>");
			a = a.replace(/\[size=(.*?)\]/gi, "<font size='$1'>").replace(/\[\/size\]/gi, "</font>");
			a = a.replace(/\[font=(.*?)\]/gi, "<font face='$1'>").replace(/\[\/font\]/gi, "</font>");;
			a = a.replace(/\[c\]/gi, "<center>").replace(/\[\/c\]/gi, "</center>");
			a = a.replace(/\[center\]/gi, "<center>").replace(/\[\/center\]/gi, "</center>");
			a = a.replace(/\[s\]/gi, "<small>").replace(/\[\/s\]/gi, "</small>");
			a = a.replace(/\[b\]/gi, "<b>").replace(/\[\/b\]/gi, "</b>");
			a = a.replace(/\[i\]/gi, "<i>").replace(/\[\/i\]/gi, "</i>");
			a = a.replace(/\[u\]/gi, "<u>").replace(/\[\/u\]/gi, "</u>");
			a = a.replace(/\[br\]/gi, "<br>").replace(/\[\/br\]/gi, "</br>");
			a = a.replace(/\[hr\]/gi, "<hr>").replace(/\[\/hr\]/gi, "</hr>");
			a = a.replace(/\[list=(.*?)\]([^]*?)\[\/list\]/gi, "<ol type='$1'>$2</ol>");
			a = a.replace(/\[list\]/gi, "<ul type='square'>").replace(/\[\/list\]/gi, "</ul>");
			a = a.replace(/\[strike\]/gi, "<strike>").replace(/\[\/strike\]/gi, "</strike>");
			a = a.replace(/\[sub\]/gi, "<sub>").replace(/\[\/sub\]/gi, "</sub>");
			a = a.replace(/\[sup\]/gi, "<sup>").replace(/\[\/sup\]/gi, "</sup>");
			a = a.replace(/\[\*\]/g, "<li>").replace(/\[\/\*\]/g, "</li>");
			a = a.replace(/\[user\](.*?)\[\/user\]/gi, "<a href='profile.cgi?action=show&member=$1'>$1</a>");
			a = a.replace(/\[img.*?(\[chess\].*?\[\/chess\]).*?\]/gi, "$1");
			a = a.replace(/\[chess\](.*?)\[\/chess\]/gi, "<img src='http://chess.ru-board.com/chess.php?position=$1'>");
			e = a.match(/&lt;no&gt;[^]*?&lt;\/no&gt;/g);
			if (e) {
				for (var i = 0; i < e.length; i++) {
					var f = e[i].replace(/&lt;/g, "[").replace(/&gt;/g, "]").replace(/\[no\]/gi, "").replace(/\[\/no\]/gi, "");
					a = a.replace(e[i], f)
				}
			};
			var sm = a.match(/:[a-z]+?:/g) || [],
				bsms = g("tsms");
			if (bsms) {
				for (var i = 0; i < sm.length; i++) {
					var smi = bsms.querySelector("img[alt='" + sm[i] + "']");
					if (smi) {
						a = a.replace(sm[i], "<img src='" + smi.src + "'>")
					}
				}
			};
			a = fascii(a);
			a = a.replace(/\s\n/g, "<br>");
			return a
		};

		function tobb(c, d) {
			var c = c.replace(/<a.*?href="(.*?)".*?>(.*?)<\/a>/gi, "[url=$1]$2[/url]").replace(/javascript:void\(link\('(\#\d{1,2})'\)\)/, "$1"),
				ax = Array.prototype.map.call(d.querySelectorAll("font"), function(x) {
					return x.outerHTML
				});
			for (var i = ax.length; i--;) {
				if (ax[i].match(/font size/)) {
					c = c.replace(/<font size="(.{1,3}?)pt"(.*?)<\/font>/gi, "[size=$1$2[/size]")
				};
				if (ax[i].match(/font color/)) {
					c = c.replace(/<font color="(.*?)"(.*?)<\/font>/gi, "[color=$1$2[/color]")
				};
				if (ax[i].match(/font face/)) {
					c = c.replace(/<font face="(.*?)"(.*?)<\/font>/gi, "[font=$1$2[/font]")
				}
			};
			c = c.replace(/<(ser|fmar)>/gi, "").replace(/<\/(ser|fmar)>/gi, "");
			c = c.replace(/<img src="(.*?)".*?>/gi, "[img]$1[/img]");
			c = c.replace(/<span id="qst\d*".*?<\/span>/gi, "");
			c = c.replace(/<span.*?>(.*?)<\/span>/gi, "$1");
			c = c.replace(/<b q="">/gi, "<b>");
			c = c.replace(/<small><b>Цитата:<\/b><\/small><table.*?"lgf">(.*?)<\/td.*?\/table>/gi, "[q]$1[/q]");
			c = c.replace(/<tr class="lgf"><td>(.*?)<\/td>/gi, "<tr>$1");
			c = c.replace(/<ol type="1">/gi, "[list=1]").replace(/<\/ol>/gi, "[/list]");
			c = c.replace(/<ol type="a">/gi, "[list=a]").replace(/<\/ol>/gi, "[/list]");
			c = c.replace(/<ul type="square">/gi, "[list]").replace(/<\/ul>/gi, "[/list]");
			c = c.replace(/<li>/gi, "[*]").replace(/<\/li>/gi, "");
			c = c.replace(/<td.*?>/gi, "<tab>").replace(/<\/td>/gi, "");
			c = c.replace(/<table.*?>/gi, "[table]");
			c = c.replace(/<tr .*?>/gi, "[tr]").replace(/<\/tr>/gi, "");
			c = c.replace(/<tbody>/gi, "").replace(/<\/tbody>/gi, "");
			c = c.replace(/<hr.*?>/gi, "[hr]");
			c = c.replace(/small>/gi, "s]");
			c = c.replace(/s>/gi, "strike]");
			c = c.replace(/<br>\s/gi, "\n");
			c = c.replace(/<br>/gi, "\n");
			c = c.replace(/</gi, "[").replace(/>/gi, "]");
			c = c.replace(/&nbsp;/gi, " ");
			c = c.replace(/div align="center"([^]*?)\/div/gi, "c$1/c");
			c = c.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
			return c
		};

		function fitc(a, b) {
			var c = a.value.substring(0, a.selectionStart),
				d = a.value.substring(a.selectionEnd, a.value.length),
				e = c != "" && !c.match(/\s$/) ? " " : "";
			f = d !== "" && !d.match(/^\s/) ? " " : "";
			if (e != "" && f != "") {
				var c1 = c.split(" "),
					d1 = d.split(" ")[0];
				c1 = c1[c1.length - 1];
				if (confirm("Курсор в середине слова:\n" + c1 + "↔" + d1 + "\nПроизвести вставку в конец текста?")) {
					a.value = a.value + e + b
				}
			} else {
				a.value = c + e + b + f + d
			}
		};

		function eUC(a) {
			return escape(a)
		};

		function dUC(a) {
			return unescape(a)
		};

		function fRegEsc(a) {
			return (a + "").replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&")
		};

		function fcT() {
			g("ltm") && setTimeout(function() {
				var a = ((performance.timing.loadEventEnd - performance.timing.fetchStart) / 1e3).toFixed(2);
				g("ltm").innerHTML += "<span class='a'>Сайт найден на: <span class='r'>" + (performance.timing.domainLookupEnd - performance.timing.fetchStart) / 1e3 + " сек.</span></span><br><span class='a'>Соединение установлено на: <span class='r'>" + (performance.timing.connectEnd - performance.timing.fetchStart) / 1e3 + " сек.</span></span><br><span class='a'>Отклик сервера: <span class='r'>" + ((performance.timing.responseStart - performance.timing.requestStart) / 1e3).toFixed(2) + " сек.</span></span><br><span class='a'>Передача информации началась на: <span class='r'>" + ((performance.timing.responseStart - performance.timing.fetchStart) / 1e3).toFixed(2) + " сек.</span></span><br><span class='a'>Вся информация передана на: <span class='r'>" + ((performance.timing.responseEnd - performance.timing.fetchStart) / 1e3).toFixed(2) + " сек.</span></span><br><span class='a'>Длительность передачи: <span class='r'>" + (performance.timing.responseEnd - performance.timing.responseStart) / 1e3 + " сек.</span></span><br><span class='a'>Структура страницы загрузились на: <span class='r'>" + ((performance.timing.domContentLoadedEventEnd - performance.timing.fetchStart) / 1e3).toFixed(2) + " сек.</span></span><br><span class='a'>Браузер завершил обработку страницы на: <span class='r'>" + ((performance.timing.domComplete - performance.timing.fetchStart) / 1e3).toFixed(2) + " сек.</span></span><br><span class='a'>Все ресурсы загрузились за: <span class='r'>" + a + " сек.</span></span>";
				g("bltm").setAttribute("end", "");
				g("ltma").innerHTML = "Страница загрузилась за: " + a + " сек."
			}, 1e3)
		};

		function fwh(a) {
			a.style.width = "auto";
			a.style.height = "auto";
			setTimeout(function() {
				var b = Math.ceil(parseInt(getComputedStyle(a).width));
				a.style.width = a.id == "tsms" ? (b + (b & 1)) + "px" : (b - (b & 1)) + "px";
				var c = Math.ceil(parseInt(getComputedStyle(a).height));
				a.id == "CR" || (a.style.height = (c - (c & 1)) + "px")
			}, 20)
		};

		function fsv() {
			setTimeout(function() {
				var a = location.href.split("#");
				if (a.length > 1 && a[1] != "lt" && !WHEEL) {
					a = document.querySelector("a[name='" + a[1] + "']") || g(a[1]) || document.querySelectorAll(".blp a[name]")[a[1] - 1];
					a && (a.scrollIntoView(!0), window.scrollBy(0, -25))
				}
			}, 500)
		};
		chrome[roe].onMessage.addListener(function(r, sn, sR) {
			if (r.Link) {
				falert("Скопировано!<p id='CR'>" + Link + "</p>", 3E3);
				var rng = document.createRange();
				rng.selectNode(CR);
				var sel = window.getSelection();
				sel.removeAllRanges();
				sel.addRange(rng);
				document.execCommand("copy");
				falert("Скопировано!<p id='CR'>" + Link + "</p>", 3E3);
				sel.removeAllRanges()
			};
			if (r.HTML) {
				var gs = window.getSelection().getRangeAt(0).cloneContents(),
					div = document.createElement("div");
				div.appendChild(gs);
				var html = div.innerHTML;
				falert("Скопировано!<p id='CR'></p>", 3E3);
				CR.innerText = tobb(html, div);
				var rng = document.createRange();
				rng.selectNode(CR);
				var sel = window.getSelection();
				sel.removeAllRanges();
				sel.addRange(rng);
				document.execCommand("copy");
				falert("Скопировано!<p id='CR'>" + html + "</p>", 3E3);
				sel.removeAllRanges()
			};
			if (r.COPY) {
				document.designMode = "on";
				document.addEventListener("mouseup", function(e) {
					if (e.button == 2 || (e.target.tagName != "A" && pN(e.target, 1).tagName != "A")) {
						document.designMode = "off"
					}
				})
			}
		});
		var T0 = setInterval(function() {
			if (document.head) {
				clearInterval(T0);
				var dlh = location.href,
					pass = g_c("apasswordcookie");
				try {
					l["fix.align"] || fstal()
				} catch (e) {};
				/* пустые черновики, накопленные прежними версиями */
				for (var i = l.length; i--;) {
					var k = l.key(i);
					/^asave&/.test(k) && l[k] === "" && rls(k)
				};
				document.onmouseover = function(e) {
					var a = (e.target.tagName == "A") ? e.target : pN(e.target, 1);
					if (a.href) {
						Link = "[url=" + a.href + "]" + a.innerHTML + "[/url]"
					}
				};
				if (s.reload) {
					rss("reload");
					dlh.match("topic.cgi?") && (location.href = location.href)
				};
				falert("Проверка пароля", 1E3);
				if ((!pass || pass == "нет данных") && l.login) {
					rul();
					rup();
					!dlh.match("logout") && (!dlh.match(/profile.cgi$/) || !!document.title.match(/Ошибка/)) && (s.reload = 1, location.reload())
				} else {
					dlh.match(/.*topic=\d*/) && sxr();

					function anim(e, v) {
						var d = Date.now(),
							s = setInterval(function() {
								var i = (Date.now() - d) / 500;
								e.style.opacity = 0 < v ? 1 - i : 1 * i;
								sd(e, 1);
								1 < i && (clearInterval(s), 1 == v && (sd(e)))
							}, 1)
					};
					var DRS = {
							loading: "Загрузка",
							interactive: "Загрузка ресурсов",
							complete: "Завершено"
						},
						T1 = setInterval(function() {
							falert("Состояние загрузки страницы: " + DRS[document.readyState], 0);
							if (document.readyState !== "loading") {
								clearInterval(T1);
								var ll = l.dup || "false";
								if (dlh.match("topic.cgi")) {
									dlh = dlh.match("start=") ? dlh : (document.querySelector("a[href*='addbookmark']") || {
										href: dlh
									}).href.replace("tools.cgi?action=addbookmark&", "topic.cgi?")
								};
								chrome[roe].sendMessage({
									needback: 1
								}, function(a) {
									if (!a) return;
									if (a.comback == 1 && l.back && confirm("Список тем в окне расширения пуст. Есть сохранённая копия списка и настроек этого окна от " + l.tback + ". Загрузить её?")) {
										chrome[roe].sendMessage({
											okcomback: l.back,
											tokcomback: l.tback
										});
										alert("Готово!")
									};
									chrome[roe].sendMessage({
										ul: g_c("amembernamecookie"),
										up: g_c("apasswordcookie"),
										ll: ll
									})
								});

								function upds(a) {
									var T2 = setInterval(function() {
										var b = s[a];
										if (updt > 0 && b && b != "") {
											g("tupd").innerText = updt + " Таймер";
											document.title = updt + " - Таймер";
											updt--;
											s.to = updt + " - таймер"
										} else {
											clearInterval(T2);
											rss("to");
											if (updt == 0) {
												rup();
												location.reload()
											} else {
												g("tupd").innerText = "Таймер"
											}
										}
									}, 1E3)
								};

								function scv() {
									if (s.scv) {
										var t = new Date().toTimeString().substr(0, 8);
										s.to && (t += "<br><span style='font-size: 50px; font-family: Times New Roman'>" + s.to + "</span>");
										g("bg2").innerHTML = l.tbg2 + "<span style='font-family: Times New Roman'>" + t + "</span>";
										setTimeout(scv, 300)
									}
								};

								function esc() {
									sd(serm);
									sd(cop);
									sop.checked = !1;
									sfp.checked = !1;
									if (g("tsms")) {
										pN(g("tsms"), 1).style.position = "";
										sd(g("tsms"))
									};
									if (g("media").style.display != "block") {
										sd(mediaR);
										rss("vsfp");
										g("mediaR").innerHTML = "";
										g("iser").value = "";
										g("sers").innerHTML = "";
										g("sers").style.display = "none"
									};
									sd(media);
									document.body.style.overflow = "auto";
									if (g("mpic") && g("mpic").src != "") {
										g("media").innerHTML = "";
										sd(load);
										document.body.style.overflow = ""
									};
									if (s.scv) {
										rss("scv");
										bg2.style.pointerEvents = "none";
										anim(g("bg2"), 1);
										tstyle();
										s.iscv = !0;
										anim(g("canvas"), 1);
										bg2.style.background = "#272727"
									}
								};
								if (l.logo == "true" && s.scv != "true") {
									anim(g("bg2"), 1)
								};
								if (s.scv) {
									bg2.style.pointerEvents = "auto";
									scv();
									l.iscv == "true" && nsc()
								};
								var end = 0,
									cp = 0,
									np = 0,
									xup, xdn, v0 = 'javascript:void(0)',
									E40 = document.title.match(/^403 Forbidden$|^404 Not Found$/);
								if (!l.nmor || l.nmor == "") {
									l.nmor = "Ссылка"
								};

								function dprew(a, b) {
									a = bbto(a) || "*";
									g(b).innerHTML = a;
									g(b).style.cssText = "overflow: auto; max-height: " + (l.htp || htp.value) + "px"
								};

								function lcst() {
									g("cst").value = [cbg.value, ctb.value, ctd.value, bbg.value, bcol.value, ntr.value, ntb.value, ntd.value, datsg1.value, datsg2.value, blg1.value, blg2.value, bstb.value, tcol.value, acol.value]
								};

								function fas() {
									var a = dlh.match(/forum=(\d*&).*topic=(\d*)/);
									a = "asave&" + a[1] + a[2];
									return a
								};

								/* черновик ответа: пустой не хранится */
								function fasw(v) {
									v === "" ? rls(fas()) : l[fas()] = v
								};

								function pkey() {
									g("post").addEventListener("keyup", function() {
										fasw(this.value);
										if (g("post0")) {
											g("post0").value = this.value;
											dprew(this.value, "tpost")
										}
									})
								};

								function frt(a, b, c) {
									l[c] && !l[c].match("::") && rls(c);
									if (l[c]) {
										g(a).textContent = l[c].split("::")[0];
										g(a).title = l[c].split("::")[1]
									} else {
										rul();
										rup();
										var xhr = new XMLHttpRequest();
										xhr.responseType = "document";
										xhr.onreadystatechange = function() {
											if (xhr.readyState == 4) {
												if (xhr.status == 200) {
													b = xhr.responseXML.title;
													g(a).textContent = b.split("::")[0];
													g(a).title = b.match("(.*)::")[1];
													l[c] = b.match("(.*)::")[1];
													xhr = null
												}
											}
										};
										xhr.open("GET", b, !0);
										xhr.send()
									}
								};

								function fdel() {
									for (var i = 0, a = document.querySelectorAll(".blp"); i < a.length; i++) {
										try {
											if (a[i].querySelector("span a").title.split("\n")[0] == g_c("amembernamecookie")) {
												var b = document.createElement("span");
												b.innerHTML = "<a id='rdel' data-r='" + a[i].childNodes[1].href + "' data-p='" + i + "' href='" + v0 + "' class='tpc' title='удалить сообщение'>✖</a> | ";
												a[i].insertBefore(a[i].appendChild(b), a[i].childNodes[1])
											}
										} catch (e) {
											console.log(e)
										}
									}
								};

								function fprop(a) {
									var wi = window.innerWidth,
										hi = window.innerHeight,
										tw = window.screen.availHeight - window.innerHeight;
									var pw = "width=" + (wi * .9) + ", height=" + (hi * .9) + ", top=" + tw + ", left=" + (wi * .05) + ", scrollbars";
									sd(load);
									g("media").style.pointerEvents = "none";
									g("media").style.opacity = 0;
									w0 = window.open(a, "", pw);
									document.body.style.overflow = "";
									esc()
								};

								function fpct() {
									var pp = dlh.split("forum=")[1].split("#")[0].split("&start=")[0],
										ft = dlh.match(/forum=(\d*&).*topic=(\d*)/),
										dpp = "data&" + ft[1] + ft[2],
										lp = l["last&" + ft[1] + ft[2] + "&start"];
									var op = l[dpp] || l[pp];
									if (op && lp && lp.match(RegExp("^" + dlh.match(/&start=(\d+)/)))) {
										l[dpp] = l[dpp].replace("0", "1")
									}
								};

								function fqc() {
									var a = document.querySelectorAll("a.tpc[href*='pasteQ()']");
									for (var i = 0; i < a.length; i++) {
										a.item(i).href = v0;
										a.item(i).onmouseover = function() {
											var a = window.getSelection();
											if (a != "") {
												this.setAttribute("data", a)
											}
										};
										a.item(i).onmouseout = function() {
											this.removeAttribute("data")
										};
										a.item(i).onclick = function() {
											var p = g("rep0");
											p && (p = g("rep0").style.display != "block" ? g("post") : g("post0"));
											var t = this.getAttribute("data"),
												c = pN(this, 4);
											while (c.className != "tb" && c.parentNode) {
												c = c.parentNode
											};
											var pic = c.querySelector(".dats img"),
												av = (pic && l.pic == "true") ? "[img]" + pic.src + "[/img]" : "",
												j = c.querySelector(".bottomline .tpc[href*='topic']:not(.p)"),
												n = c.querySelector(".dats b").textContent;
											j = dlh.match("&m=") ? dlh : dlh.match("&limit=") ? dlh.split("#")[0] + "#" + j.href.split("#")[1] : j.href;
											av += "[b]" + n + "[/b] [url=" + j + "][s](пост)[/s][/url]";
											if (t) {
												av += "[q]" + t + "[/q]"
											};
											if (p) {
												fitc(p, av);
												if (g("rep0").style.display != "block") {
													falert("<div id='CR'>" + bbto(av) + "</div>", 3E3);
													fwh(g("CR"))
												} else {
													g("post0").value = p.value
												}
											} else {
												var a = window.getSelection(),
													b = document.createRange();
												falert("Скопировано!<p id='CR'>" + av + "</p>", 2E3);
												b.selectNode(CR);
												a.removeAllRanges();
												a.addRange(b);
												document.execCommand("copy");
												g("CR").innerHTML = bbto(av);
												window.getSelection().removeAllRanges()
											}
										}
									}
								};

								function fasms() {
									var a = "",
										sms = "smile|wink|smirk|redface|biggrin|gigi|biglaugh|laugh|lol|winkgrin|mad|beast|splat|confused|shuffle|amazed|sad|offence|tongue|tease|yawn|tired|chih|indifferent|beer|gulp|drink|dance|up|down|kruto|wow|super|rotate|upside|jump|applause|cool|yes|no|weep|abuse|smoke|angel|baby|help|lamer|durak|user|umnik|idontnow|bad|bye|sleep|standup|chew|cranky|dandy|dont|eek|nervous|eyes|fingal|bow|glasses|gum|wave|hi|idea|lady|girl|kiss|love|loveu|inlove|sex|condom|4u|nnn|phone|pilot|pray|puke|insane|rolleyes|talk|row|rupor|scull|maniac|duel|uzi|shot|spy|stop|sun|surprise|type|vampire|yogi|clown|birthday|dedmoroz|deds|ruboard|thanks|off|loko|handin|rtfm".split('|');
									for (var i = 0; i < sms.length; i++) {
										a += "<img src='http://i.ru-board.com/s/" + sms[i] + ".gif' alt=':" + sms[i] + ":'  title=':" + sms[i] + ":' onclick='if(typeof parent.insert_tag==\"function\")parent.insert_tag(this,\"return\",\":" + sms[i] + ":\")' style='cursor:pointer'>"
									};
									l.asms = a
								};

								/* «Поиск по теме» всегда последняя в левой панели, над ней «Темы прочитаны»:
								   переносится сам элемент, обработчик остаётся */
								function lsert() {
									g("mkrd") && g("pgour").appendChild(g("mkrd"));
									g("sert") && g("pgour").appendChild(g("sert"))
								};

								function frul() {
									var a = location.href.match(/topic(.cgi\?forum=\d+)/);
									if (a) {
										pgour.insertAdjacentHTML("beforeend", (pgour.querySelectorAll("a").length < 4 ? "<br>" : "") + "<a title='Правила раздела' class='tpc' href='//forum.ru-board.com/rule" + a[1] + "' target='_blank'><span class='webd' style='color: #f00'>≡ </span>Правила раздела</a>");
										lsert()
									}
								};

								function fsTa(a, b) {
									if (window.getSelection() != "") {
										setTimeout(function() {
											var d = a.value,
												c = d.indexOf(b),
												e, f = a.cloneNode();
											document.body.appendChild(f);
											a.focus();
											a.setSelectionRange(c, c + b.length);
											f.value = d.substring(0, c);
											e = f.clientHeight == f.scrollHeight ? 0 : f.scrollHeight - 100;
											f.remove();
											a.scrollTop = e
										}, 100)
									}
								};
								l.asms || fasms();
								try {
									var acp = 0,
										updt = l.ttime,
										f = document.getElementsByTagName("td")[1];
									E40 ? window.stop() : f ? f.setAttribute("id", "pt1") : document.body.innerHTML;
									f.innerHTML += txt[0];
									if (acsst.length > 0) {
										g("cbac").innerHTML = "<br>&nbsp; &nbsp; &nbsp; &nbsp; Включить альтернативный стиль страниц:";
										for (var i = 1; i < acsst.length; i++) {
											g("cbac").innerHTML += "<input type='checkbox' id='css" + i + "' name='acss' title='Альтернативный стиль №" + i + "'><span>№" + i + "</span>"
										}
									};
									g("ngour").innerHTML = "";
									if (+l.bgour < 4) {
										g("dgour").style.display = "none"
									} else {
										for (i = 4; i <= +l.bgour; i++) {
											g("pgour").innerHTML += "<div id='bbgour" + i + "'><a class='tpc' id='gour" + i + "' title='Переход к странице' href='" + v0 + "'><span class='webd'>8</span></a></div>";
											g("ngour").innerHTML += "<div id='bfigour" + i + "'><b>адрес:</b><input type='text' style='width: 400px' id='igour" + i + "' title='Адрес для перехода'><b> Название:</b><input type='text' style='width: 300px' id='igour" + i + "t' title='Подсказка для ссылки'></div>"
										};
										lsert()
									};
									for (var i = 0; i < l.length; i++) {
										var a = l.key(i);
										if (a.match(/^gour\d*/)) {
											var b = a.match(/\d+/);
											g("gour" + b).href = l["gour" + b];
											g("gour" + b).innerHTML = "<span class='webd'>8</span>" + l["gour" + b + "t"];
											g("gour" + b).title = l["gour" + b + "t"]
										}
									};
									var gp = document.getElementsByClassName("post");
									if (!dlh.match("messanger")) {
										finj("f2()");
										if (!dlh.match("limit")) {
											var TM1 = setInterval(function() {
												if (end == 1) {
													clearInterval(TM1);
													var gb = document.querySelectorAll(".tb .bottomline span.tpc");
													for (var i = 0; i < gb.length; i++) {
														var h = gb[i].querySelector(".tpc").href.match(/(.*c=\d+)(.*=|)(\d*)#(\d*)/);
														s.sxr == "21" && h[4] == 1 && (h[3] = 0);
														gb[i].innerHTML = "<a class='tpc p' title='Персональная ссылка' href='" + h[1] + "&start=" + (+h[3] + (+h[4] - 1) - (+h[3] > 0 && (+s.sxr % 2 || 0))) + "&limit=1&m=0#1'>Пост № " + h[4] + "</a> | " + gb[i].innerHTML
													}
												}
											}, 2e3)
										}
									};
									if (dlh.match("printtopic")) {
										var px = document.querySelectorAll("IMG[src='1px.gif']");
										for (var i = px.length; i--;) {
											px[i].remove()
										};
										for (var i = 0; i < gp.length; i++) {
											gp[i].style.padding = "10px";
											sd(gp[i], 1);
											gp[i].style.margin = "0"
										};
										gp = document.getElementsByClassName("dats");
										for (var i = 0; i < gp.length; i++) {
											gp[i].firstChild.className = "poster"
										}
									};
									if (dlh.match("reply")) {
										l[fas()] && (g("post").value = l[fas()]);
										pkey()
									};
									dlh.match("topic.cgi") && sd(sert, 1);
									if (!g("post") && dlh.match(/\/topic.cgi\?forum/)) {
										fpct();
										fqc()
									};
									if (g("post") && dlh.match("topic.cgi")) {
										var more = "[b][more=" + l.nmor + "]",
											more2 = "[/more][/b]",
											ft = dlh.match(/forum=(\d*&).*topic=(\d*)/),
											dpp = "data&" + ft[1] + ft[2],
											lpp = dlh.split("forum=")[1].match(/.*&topic=\d+/);
										lpp = l[lpp] ? l[lpp].split(",") : l[dpp] ? l[dpp].split(",") : [];
										var mx = (lpp.length == 3) ? lpp[2] : 20,
											npp = mx & 1;

										function mes() {
											/* страница одного поста («Пост № N», &limit=) отметку о прочитанном не меняет */
											if (/[?&]limit=/.test(dlh)) return;
											if (acp > npp) {
												var a = "last&" + b0.match(/forum=(\d*&)/)[1],
													at = new Date();
												a3 = at.toLocaleDateString() + " - " + at.toTimeString().substr(0, 8), ft = b0.match(/forum=(\d*&).*topic=(\d*)/), pg = document.title.match(/\[(.+)\]/);
												n = b1.length;
												/* b1[n - 1] уже выровнен, sh — сдвиг адреса; пишем начало страницы и номер поста на ней */
												var w = fsal(+b1[n - 1] + (sh || 0), acp, +s.sxr || +mx);
												if (b1[n - 2].match(/^\d+&start$/) && b1[n - 1].match(/^\d+$/) && (l.blast == "true" && l["data&" + ft[1] + ft[2]] || l.blast != "true")) {
													l[a + b1[n - 2]] = [w[0], w[1], a3, (sh ? w[0] / 20 + 1 : (pg ? pg[1] : 1))];
													l["title&" + ft[1] + ft[2]] = document.title.match("(.*)::")[1];
													l.dol ? rls(b1[n - 2]) : l[b1[n - 2]] = [w[0], w[1]];
													if (!l[a + b1[n - 2]]) {
														alert("Ошибка записи в локальное хранилище!\nВозможно оно переполнено.")
													}
												};
												if (dlh.match("&bm=")) {
													var pp = dlh.split("forum=")[1].split("#")[0].split("&start=")[0],
														dpp = "data&" + ft[1] + ft[2];
													var op = l[dpp] || l[pp];
													if (op) {
														var pn = document.querySelectorAll("span.tpc")[acp - 1],
															dc = pn.querySelector("a.tpc[href*='java']").text,
															v = dc.replace(/(.+)\s(.+)/, "$2 $1");
														var lcp = (op.split(",").length == 3) ? "," + op.split(",")[2] : "";
														lcp && acp > lcp && (lcp = acp);
														l[dpp] = "1," + v + lcp;
														l.dol ? rls(pp) : l[pp] = "1," + v + lcp;
														dc = pn.innerText.match(/(\d{2}:.{13})$/)[1];
														var p = sh ? w[0] : b1[b1.length - 1],
															pl = sh ? w[1] : acp;
														setTimeout(function() {
															chrome[roe].sendMessage({
																bm: 1,
																ch: dlh.match(/.*&topic=\d+/)[0],
																pg: p,
																lp: pl,
																tl: tl,
																dp: dc,
																mp: s.sxr || mx
															})
														}, 1e3)
													}
												}
											}
										};
										var lbl = l.bl,
											lwl = l.wl;
										for (var i = 0; i < gp.length; i++) {
											var e = gp[i].getElementsByTagName("*").length;
											if (l.bigp == "true" && e > 2E3) {
												var h = gp[i].innerHTML,
													p = (i + 1);
												gp[i].innerHTML = "<div class='wide'><center><p><b>Возможно этот пост вызывает проблемы с отображением (количество элементов - " + e + "), его можно увидеть в отдельном окне</b></p><br><a class='tpc' id='Пост№" + p + "' title='Открыть в отдельном окне' href='" + v0 + "'>Открыть в окне</a></center></div><br>";
												s["Пост№" + p] = h
											};
											sd(gp[i], "initial");
											var n = pN(gp[i], 2).childNodes[0],
												x0 = pN(gp[i], 1),
												x1 = document.createElement("span"),
												px = document.querySelectorAll(".post").length > (dlh.match("limit") ? +dlh.match(/limit=(\d*)/)[1] : 1);
											x1.className = "ign";
											x1.innerHTML = "<p style='text-align: center'><a id='ignP' class='tpc' href='" + v0 + "' data='" + n + "' title='Однократный показ сообщения'>Текст поста скрыт (Игнор)</a></p>";
											x0.insertBefore(x0.appendChild(x1), x0.childNodes[x0.childNodes.length - 1]);
											n = n.childNodes[0].innerText || n.childNodes[1].innerText;
											if (lbl.match(n) || (px && l.hhp == "true" && i == 0 && s.sxr != "20")) {
												sd(gp[i]);
												sd(x1, 1);
												!lbl.match(n) && l.hhp == "true" && i == 0 && (x1.querySelector("p").innerText = "Скрытие первого поста")
											}
										};
										falert("Подсчёт постов", 0);
										n = document.getElementsByName("membername")[0].value;
										if (n != "") {
											var smpost = [],
												snpost = [],
												x = document.getElementsByTagName("a"),
												xn = "";
											for (var i = 0; i < x.length; i++) {
												if (x[i].className == "m") {
													acp++;
													falert("Подсчёт постов - " + acp, 0);
													xn = x[i].text;
													x[i].setAttribute("id", acp);
													/* нет строки под постом или .blp — подпись этого поста не перестраиваем, пост считаем дальше */
													var bl = document.querySelectorAll(".bottomline")[acp - 1],
														bt = bl && bl.querySelector(".tpc"),
														bc = document.querySelectorAll(".blp")[acp - 1],
														bn = bt && bc ? bc.childNodes[7] : null,
														PM = pN(x[i], 1);
													if (bn) {
														bn = bc.childNodes[7].text == "ICQ";
														PM.innerHTML += "<br>" + bt.innerHTML.split("|")[0] + "<br>" + bt.innerHTML.split("|")[1];
														for (var j = 0; j < 5; j++) {
															bt.childNodes[0].remove()
														};
														PM.innerHTML += "<br>" + bc.innerHTML.split("|")[1] + " " + bc.innerHTML.split("|")[2].replace("Сообщение", "ЛС") + (bn ? bc.innerHTML.split("|")[3] : "");
														for (var j = 0; j < (bn ? 6 : 4); j++) {
															bc.childNodes[2].remove()
														}
													};
													l.ifrd == "true" && (PM.innerHTML += "<a id='frd' class='tpc' title='" + xn + "\nДобавить / удалить' href='" + v0 + "'>Друг</a>");
													PM.innerHTML += " <a id='piu' class='tpc' title='" + xn + "\nДобавить / удалить описание' href='" + v0 + "'>!</a>";
													PM.textContent.match("BANNED") && (PM.innerHTML = PM.innerHTML.replace(/(BANNED)/, "<span class='red'>$1</span>"), PM.nextElementSibling && PM.nextElementSibling.querySelector(".post") && (PM.nextElementSibling.querySelector(".post").style.opacity = ".3"));
													PM.innerHTML += "<br><br>";
													l.hlu == "true" ? PM.innerHTML += "<div class='hlu'>нет данных</div><br><br>" : "<br><br>";
													PM.innerHTML += "<div class='status'></div><br><br>";
													var p = pN(x[i], 2).querySelector(".post"),
														nm = g_c("amembernamecookie"),
														av = PM.getElementsByTagName("img")[0];
													if (av && xn == nm) {
														var v = av.src.split(/avatars\/(.*)\.gif/)[1];
														if (v != l.av) {
															l.av = v
														}
													};
													if (av) {
														av.style.margin = "-8px 0";
														var v = pN(x[i], 2).querySelector(".sing");
														if (v) {
															v = v.querySelector("a");
															v && v.textContent == " " && (av.src = v.href, av.className = "av")
														}
													} else {
														delete l.av
													};
													if (p && !x[i].textContent.match(nm) && p.textContent.match(nm)) {
														np++;
														snpost.push(acp)
													}
												};
												if (x[i].title == "Посмотреть профиль участника " + n) {
													x[i].innerHTML = "<span class='red'>" + x[i].innerHTML + "</span>";
													cp++;
													smpost.push(acp)
												};
												if (x[i].text == "Сообщить модератору") {
													x[i].setAttribute("title", "Сообщить модератору о нарушении");
													x[i].innerHTML = "Модератору";
													var nb = "Игнорировать",
														nbt = xn + "\n" + "Добавить / исключить";
													if (l.hhp == "true" && acp == 1) {
														nb = "Скрыть/Показать";
														nbt = "Однократный показ сообщения"
													};
													var x0 = pN(x[i], 1),
														x1 = document.createElement("span");
													x1.innerHTML = " | <a class='tpc' title='" + nbt + "' href='" + v0 + "'>" + nb + "</a> | <a class='tpc' title='Отправить уведомление об ответе пользователю " + xn + "' href='messanger.cgi?action=new&touser=" + xn + "' target='" + acp + "'>Уведомление</a> | <a class='tpc' id='sertp' data='" + xn + "' title='Поиск постов этого автора в теме' href='javascript:void(0)'>Поиск</a>";
													x0.insertBefore(x0.appendChild(x1), x0.childNodes[x0.childNodes.length - 2])
												}
											};
											fpiu();
											fwl();
											finj("f1()");
											finj("f3()");
											fdel();
											chrome[roe].sendMessage({
												av: l.av || "0"
											});
											s.mpost = smpost;
											s.npost = snpost
										};

										function reprew() {
											var d = g("rep0"),
												p = g("post"),
												p0 = g("post0");
											if (d.style.display != "block") {
												g("tpost").innerHTML = p.value == "" ? "*" : bbto(p.value);
												anim(d, 0);
												g("rep0").style.left = window.innerWidth / 2 - parseInt(getComputedStyle(g("rep0")).width) / 2 + "px";
												p0 && (p0.value = p.value)
											} else {
												anim(d, 1);
												tstyle()
											}
										};

										function upd() {
											var lh = s[dlh.split("#")[0]];
											if (lh && lh != "") {
												if (acp > lh) {
													chrome[roe].sendMessage({
														pls: "1"
													});
													alert("На этой странице есть новые ответы - " + (acp - lh));
													rss(dlh.split("#")[0]);
													esc()
												} else {
													upds(dlh.split("#")[0])
												}
											}
										};

										function fsam() {
											var p = document.querySelector("textarea[name=post]");
											a = (p.value.match(/\[more\][^]*?\[\/more\]/gi) || []).concat(p.value.match(/\[more=.*?\][^]*?\[\/more\]/gi) || []), b = "", pn = document.querySelector("input[name='postno']");
											pn = pn ? pn.value : pn;
											var h0 = "http://forum.ru-board.com/topic.cgi?forum=" + document.querySelector("input[name='forum']").value + "&topic=" + document.querySelector("input[name='topic']").value + "&start=" + (pn ? +pn - 1 : "<span class='red'>номер поста</span>") + "&limit=1&m=";
											for (var i = 0; i < a.length; i++) {
												var n = a[i].match(/\[(more(=|)(.*?))\]([^]*?)\[\/more\]/),
													h = h0 + (i + 1) + "#1";
												n3 = n[3] != "" ? n[3] : "more";
												b += "<div class='dmr'>" + (pn ? "<a href='" + h + "'>" + n3 + "</a>" : n3) + "<div " + n[1] + ">" + bbto(n[4]) + "</div></div>" + h + "<hr>"
											};
											if (b != "") {
												media.innerHTML = "<table class='tbm'><tbody><tr><td bgcolor='#FFFFFF'>" + b + "</td></tr></tbody></table>";
												g("media").style.opacity = 1;
												sd(media, 1);
												g("media").style.pointerEvents = "auto"
											} else {
												alert("Тег more в тексте не найден.")
											}
										};
										f.innerHTML += txt[1];
										var a = document.querySelectorAll("a[href*='new&forum']");
										if (l.nbp0 == "true") {
											document.getElementsByTagName("td")[1].innerHTML += "<div id='nbpanel0'></div>";
											pN(document.querySelector(".sh1"), 3).setAttribute("id", "nbpanel1");
											nbpanel0.appendChild(nbpanel1);
											pN(document.querySelector("a[href*='log']"), 4).setAttribute("id", "nbpanel2");
											nbpanel0.appendChild(nbpanel2);
											var d = document.getElementsByClassName("tit");
											pN(d[0], 3).setAttribute("id", "nbpanel3");
											sd(pN(d[d.length - 1], 3));
											nbpanel0.appendChild(nbpanel3);
											pN(document.querySelector("a[href*='printtopic']"), 4).setAttribute("id", "nbpanel4");
											nbpanel0.appendChild(nbpanel4);
											pN(a[0], 4).setAttribute("id", "nbpanel5");
											nbpanel0.appendChild(nbpanel5);
											var e = document.getElementsByName("forumjump")[0];
											e.setAttribute("id", "nbpanel6");
											sd(pN(e, 1));
											nbpanel0.appendChild(nbpanel6);
											var c = document.getElementsByClassName("small");
											if (c.length == 4) {
												sd(pN(c[1], 4), "flex");
												sd(pN(c[2], 1));
												sd(pN(c[3], 3))
											} else {
												sd(pN(c[0], 1));
												sd(pN(c[1], 3))
											};
											g("nbpanel0").onclick = function() {
												l.nbp0c == "true" && (g("nbpanel0").style.left = "-10px")
											};
											g("nbpanel0").onmouseleave = function() {
												if (l.nbp0c == "true" && g("nbpanel0").style.left == "-10px") {
													g("nbpanel0").style.left = "-550px"
												}
											}
										};
										var b = document.querySelectorAll(".small b")[0];
										if (b) {
											c = b.previousElementSibling, d = b.nextElementSibling, k1 = c ? "<a id='first' class='tpc' href='" + dlh.replace(/&start.*/, "&&start=0") + "'>««« Первая</a> | <a id='prev' class='tpc' href='" + c.href + "'>« Предыдущая</a>" : "", k2 = d ? "<a id='next' class='tpc' href='" + d.href + "'>Следующая »</a> | <a id='lastp' class='tpc' href='" + pN(b, 1).lastChild.previousElementSibling.href + "'>Последняя »»»</a>" : "";
											pN(a[1], 4).querySelector("td").style.textAlign = "center";
											pN(a[1], 4).querySelector("td").innerHTML = k1 + " | <span style='color:#900'><b>" + b.textContent + "</b></span> | " + k2;
											c && (first.onclick = prev.onclick = function() {
												rup()
											});
											d && (lastp.onclick = next.onclick = function() {
												rup()
											});
											!c && !d && sd(pN(a[1], 4).querySelector("tr"))
										};
										var a = document.querySelector("a[href*='addbookmark']");
										if (a) {
											a = pN(a, 1).innerHTML += " • <a id='addR' title='Добавить тему в RSS модуль' href='" + v0 + "'>Добавить в RSS модуль</a>";
											g("addR").onclick = function() {
												var pn = document.querySelectorAll("span.tpc")[acp - 1],
													dp = pn.querySelector("a.tpc[href*='java']").text,
													tl = document.title.match(/(.+?)\s::/)[1],
													pg = dlh.match(/&start=(\d+)/);
												dp = pn.innerText.match(/(\d{2}:.{13})$/)[1];
												var w = fsal(pg ? pg[1] : 0, acp, +s.sxr || +mx);
												chrome[roe].sendMessage({
													lim: /[?&]limit=/.test(dlh) ? 1 : 0,
													add: 1,
													ch: dlh.match(/.*&topic=\d+/)[0],
													pg: String(w[0]),
													lp: w[1],
													tl: tl,
													dp: dp,
													mp: s.sxr
												});
												falert("Тема добавлена в RSS модуль!", 2e3)
											}
										};
										setTimeout(function() {
											var sp = document.querySelectorAll("span.tpc"),
												pn = sp[acp - 1] || sp[sp.length - 1];
											/* страница одного поста («Пост № N», &limit=) запись фона не трогает */
											if (!pn || /[?&]limit=/.test(dlh)) {
												return
											};
											var da = pn.querySelector("a.tpc[href*='java']"),
												dp = da ? da.text : "",
												tt = document.title.match(/(.+?)\s::/),
												tl = tt ? tt[1] : document.title,
												pg = dlh.match(/&start=(\d+)/);
											var dm = pn.innerText.match(/(\d{2}:.{13})$/);
											dp = dm ? dm[1] : dp;
											/* в запись фона — начало страницы и номер поста на ней (и для «Пост № N» с limit=1) */
											var w = fsal(pg ? pg[1] : 0, acp || document.querySelectorAll("span.tpc").length, +s.sxr || +mx);
											chrome[roe].sendMessage({
												upd: 1,
												add: /action=maillist|forum=bm/.test(document.referrer) ? 1 : 0,
												ch: dlh.match(/.*&topic=\d+/)[0],
												pg: String(w[0]),
												lp: w[1],
												tl: tl,
												dp: dp,
												mp: s.sxr
											})
										}, 2e3);
										document.addEventListener("mousedown", function(e) {
											if (e.target.id.match(/cop(t|html)/)) {
												var a = window.getSelection(),
													b = document.createRange();
												falert("Скопировано!<p id='CR'>" + a + "</p>", 2E3);
												if (e.target.id == "copt") {
													g("CR").innerText = a + ""
												} else {
													g("CR").innerHTML = "";
													g("CR").appendChild(window.getSelection().getRangeAt(0).cloneContents());
													g("CR").innerText = g("CR").innerHTML
												};
												b.selectNode(CR);
												a.removeAllRanges();
												a.addRange(b);
												document.execCommand("copy");
												window.getSelection().removeAllRanges();
												document.designMode = "off"
											}
										});
										document.addEventListener("mouseup", function(e) {
											var p = g("post"),
												t = window.getSelection();
											t != "" && (wgS = t + "");
											if (t != "" && p) {
												s.wgs = t;
												var c = t.focusNode,
													divp, div = document.createElement("div"),
													tm1, reg = /^(?:B|U|A|FONT|I|S|small)$/i;
												while (c.className != "tb" && c.parentNode) {
													c = c.parentNode
												};
												j = c.querySelector(".bottomline .tpc[href*='topic']:not(.p)"), n = c.querySelector(".m b").textContent;
												j = dlh.match("&m=") ? dlh : dlh.match("&limit=") ? dlh.split("#")[0] + "#" + j.href.split("#")[1] : j.href;
												s.unq = "[url=" + j + "][b]" + n + "[/b][/url]";
												s.qq = "[b]" + n + "[/b] [url=" + j + "][s](пост)[/s][/url][q]" + t + "[/q]";
												divp = t.getRangeAt(0).commonAncestorContainer;
												if ((divp.tagName && divp.tagName.match(reg)) || divp.parentElement.tagName.match(reg)) {
													tm1 = divp.cloneNode(!0);
													try {
														tm1.textContent = "";
														tm1.appendChild(t.getRangeAt(0).cloneContents())
													} catch (e) {
														tm1.textContent = s.wgs
													}
												};
												if (tm1) {
													while (divp.parentElement.tagName.match(reg) || divp.parentElement.className == "pusto") {
														divp = divp.parentElement;
														var tm0 = divp.cloneNode(!0);
														tm0.textContent = "";
														tm0.appendChild(tm1);
														tm1 = tm0.cloneNode(!0)
													}
												};
												div.appendChild(tm1 ? tm1 : t.getRangeAt(0).cloneContents());
												var boss = div.querySelectorAll("[data-select-like-a-boss]")[0],
													clas = div.querySelectorAll("b[class]")[0],
													wide = div.querySelector(".wide"),
													ign = div.querySelector(".ign"),
													blp = div.querySelector(".blp"),
													red = div.querySelector(".post .red");
												boss && boss.removeAttribute("data-select-like-a-boss");
												clas && clas.removeAttribute("class");
												ign && ign.remove();
												wide && (div.innerHTML = div.innerHTML.replace(wide.outerHTML, wide.innerHTML));
												blp && (div.innerHTML = div.innerHTML.replace(blp.outerHTML, blp.innerHTML));
												red && (div.innerHTML = div.innerHTML.replace(RegExp(red.outerHTML, "g"), red.innerHTML));
												while (div.querySelector(".pusto")) {
													var pusto = div.querySelector(".pusto");
													div.innerHTML = div.innerHTML.replace(pusto.outerHTML, pusto.innerHTML)
												};
												var html = div.innerHTML;
												s.cht = tobb(html, div);
												s.usq = "[q][url=" + j + "]" + s.wgs + "[/url][/q]";
												s.qt = "[b]" + n + "[/b] [url=" + j + "][s](пост)[/s][/url][q]" + tobb(html, div) + "[/q]";
												if (l.iqm == "true" && c.tagName && !e.altKey) {
													sd(qmenu, 1);
													var ww = window.innerWidth - 100,
														mw = qmenu.offsetWidth,
														px = (e.pageX > ww - mw) ? ww - mw : e.pageX;
													qmenu.style.top = (e.pageY + 20) + "px";
													qmenu.style.left = px + "px"
												}
											} else {
												sd(qmenu)
											};
											e = e.target;
											p = g("post0");
											if (p) {
												if (pN(e, 1).className == "m") {
													g("rep0").style.display == "block" && p.click();
													setTimeout(function() {
														fitc(p, "[b]" + e.textContent + "[/b]")
													}, 20)
												};
												if (g("rep0").style.display == "block") {
													setTimeout(function() {
														fasw(p.value);
														g("post").value = p.value;
														dprew(p.value, "tpost");
														fstmp(p, g("tpost"))
													}, 50)
												}
											}
										});
										g("qmenu").onmousedown = function(e) {
											if (e.altKey || e.ctrlKey) {
												window.getSelection().removeAllRanges()
											}
										};
										g("qmenu").onclick = function(e) {
											sd(qmenu);
											e = e.target, v = "";
											if (pN(e, 1).id == "qmenu") {
												var p = g("rep0").style.display != "block" ? g("post") : g("post0");
												if (e.id.match(/cop(t|html)/)) {
													return !1
												};
												e.id == "bt" && (fitc(p, "[b]" + s.wgs + "[/b]"), v = "[b]" + s.wgs + "[/b]");
												e.id == "ct" && (fitc(p, s.cht), v = s.cht);
												e.id == "sq" && (fitc(p, s.usq), v = s.usq);
												e.id == "nq" && (fitc(p, s.unq), v = s.unq);
												e.id == "bq" && (fitc(p, s.qq), v = s.qq);
												e.id == "bqt" && (fitc(p, s.qt), v = s.qt);
												if (e.id == "stt") {
													g("mediaR").innerHTML = "<div id='res'></div>";
													g("mediaR").style.opacity = 1;
													sd(load, 1);
													sd(mediaR, 1);
													g("mediaR").style.pointerEvents = "auto";
													if (l.cser == "true") {
														fstp(s.wgs);
														g("iser").value = s.wgs
													} else {
														sxr();
														fstt(s.wgs, 0);
														g("iser").value = s.wgs
													}
												} else {
													fasw(p.value);
													if (g("rep0").style.display != "block") {
														falert("<div id='CR'>" + bbto(v) + "</div>", 3E3);
														fwh(g("CR"))
													} else {
														g("post0").value = p.value
													};
													window.getSelection().removeAllRanges()
												}
											}
										};
										pN(g("post"), 7).setAttribute("id", "fpost");
										g("bbs").onclick = function() {
											g("ppost").click();
											setTimeout(function() {
												g("post").click();
												document.getElementsByName("submit")[0].click()
											}, 500)
										};
										g("topost").onclick = function() {
											g("rep0").style.display == "block" && g("ppost").click();
											var t = this.innerText;
											if (t == "Ответить") {
												tstyle(t);
												this.innerText = "Скрыть";
												sd(fpost);
												anim(g("fpost"), 0);
												fwh(fpost)
											} else {
												l.hfp == "true" ? sd(fpost) : sd(fpost, "table-row-group");
												tstyle();
												this.innerText = "Ответить"
											};
											g("post").click()
										};
										l.hfp == "true" && sd(fpost);
										g("copd").onclick = function() {
											var d = g("cop");
											d.style.width = "400px";
											d.style.top = "auto";
											d.style.left = "auto";
											d.style.bottom = "120px";
											d.style.right = 65 + parseInt(getComputedStyle(g("cop")).width) + "px";
											d.style.display == "block" ? anim(d, 1) : anim(d, 0)
										};
										if (l.hgp == "true") {
											panel.style.top = "93%";
											panelin.style.top = "100%";
											tun.style.marginBottom = "30px"
										};
										g("cons").setAttribute("href", document.querySelector("a[href*='reply&forum']").href);
										g("clrpost").onclick = function() {
											post.value = "";
											g("post0") && (g("post0").value = "");
											tpost.innerHTML = "*";
											rls(fas())
										};
										g("QWERTY").onclick = function() {
											var p = g("post");
											if (rep0.style.display == "block") {
												p = g("post0")
											};
											var start = p.selectionStart,
												end = p.selectionEnd;
											var s = p.value.substr(start, end - start);
											this.innerText = this.innerText == "Lat<>Rus" ? "Rus<>Lat" : "Lat<>Rus";
											if (s != "") {
												var lat0 = 'qwertyuiopasdfghjkl;\'zxcvbnm\,QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>`~[].'.split(''),
													lat = 'qwertyuiopasdfghjkl;\'zxcvbnm\,QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>`~'.split(''),
													rus = ('йцукенгшщзфывапролджэячсмитьбЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮёЁхъю').split('');
												lat.push('\\[');
												lat.push('\\]');
												lat.push('\\.');
												var ar1 = lat,
													ar2 = rus;
												if (this.innerText == "Lat<>Rus") {
													ar2 = lat0;
													ar1 = rus
												};
												for (var i = 0; i < ar1.length; i++) {
													s = s.replace(RegExp(ar1[i], "g"), ar2[i])
												};
												p.value = p.value.substr(0, start) + s + p.value.substr(end);
												if (rep0.style.display == "block") {
													post.value = p.value
												}
											} else {
												falert("Необходимо выделить текст", 2E3)
											}
										};
										g("ppost").onclick = function() {
											var p = g("post"),
												d = g("rep0");
											if (g("fpost").style.display == "block") {
												sd(fpost, "table-row-group");
												g("topost").innerText = "Ответить"
											};
											if (this.innerText == "Просмотр") {
												this.innerText = "Скрыть";
												g("tpost").innerHTML = p.value == "" ? "*" : bbto(p.value);
												if (g("hr").innerHTML == "") {
													finj("f0()");
													finj("f4()");
													g("post0").addEventListener("input", function() {
														fasw(this.value);
														g("post").value = this.value;
														dprew(this.value, "tpost");
														fstmp(this, g("tpost"))
													});
													g("post0").addEventListener("mouseup", function(e) {
														var p = this;
														if (g("rep0").style.display == "block") {
															setTimeout(function() {
																fasw(p.value);
																g("post").value = p.value;
																dprew(p.value, "tpost");
																fstmp(p, g("tpost"))
															}, 40)
														}
													});
													g("hr").querySelector("img[src*='resize']").remove();
													g("htp").onchange = function(e) {
														dprew(g("post0").value, "tpost");
														l.htp = htp.value
													}
												};
												finj("f5()");
												g("post0").value = post.value;
												g("post0").click();
												tstyle("Просмотр");
												anim(d, 0);
												g("rep0").style.left = window.innerWidth / 2 - parseInt(getComputedStyle(g("rep0")).width) / 2 + "px";
												dprew(g("post0").value, "tpost")
											} else {
												this.innerText = "Просмотр";
												tstyle();
												anim(d, 1);
												g("post").click()
											}
										};
										g("tpost").addEventListener("mouseup", function() {
											fsTa(g("post0"), window.getSelection() + "")
										});
										g("mor").onchange = function() {
											if (mor.checked == !0) {
												sd(dmor, 1);
												nmor.value = l.nmor
											} else {
												sd(dmor)
											}
										};
										g("msig").onclick = function() {
											var e = g("sigm");
											if (e.style.display == "block") {
												anim(e, 1);
												return
											};
											anim(e, 0);
											fwh(e);
											sig.checked = (l.sig == "true") ? !0 : !1;
											mor.checked = (l.more == "true") ? !0 : !1;
											if (mor.checked == !0) {
												sd(dmor, 1);
												nmor.value = l.nmor
											} else {
												sd(dmor)
											};
											g("tasig").value = l.tsig || "Дополнительный текст отсутствует";
											var p = g("tasig");
											dprew(p.value, "prsig");
											p.addEventListener("keyup", function() {
												dprew(p.value, "prsig")
											})
										};
										g("sigmcl").onclick = function() {
											l.sig = sig.checked;
											l.more = mor.checked;
											l.nmor = nmor.value;
											anim(g("sigm"), 1);
											l.tsig = g("tasig").value;
											falert("Дополнительный текст сохранён!", 3E3)
										};
										g("col1").onclick = function() {
											if (l.cv) {
												rls("cv")
											} else {
												var lc = l.col1;
												lc && (lc = lc.split(","), lc[0] == "#000000" && (lc[0] = "#fff"), l.cv = [lc[0], lc[1]]) || (l.cv = ["#fff", "#000"])
											};
											tstyle()
										};
										g("col2").onclick = function() {
											if (l.cv) {
												rls("cv")
											} else {
												var lc = l.col2;
												lc && (lc = lc.split(","), lc[0] == "#000000" && (lc[0] = "#ccc"), l.cv = [lc[0], lc[1]]) || (l.cv = ["#ccc", "#000"])
											};
											tstyle()
										};
										g("col3").onclick = function() {
											if (l.cv) {
												rls("cv")
											} else {
												l.cv = ["#EADEC3", "#000"]
											};
											tstyle()
										};
										g("stxt").onclick = function() {
											var t = window.getSelection();
											t == "" && (t = wgS);
											if (t != "") {
												l.txt = t;
												alert("Сохранено:\n\n" + t)
											} else {
												alert("Необходимо выделить текст")
											}
										};
										g("ltxt").onclick = function() {
											if (l.txt) {
												var a = g("rep0"),
													b = g("post");
												if (a.style.display != "block") {
													fitc(b, l.txt)
												} else {
													fitc(g("post0"), l.txt)
												}
											} else {
												alert("Нет сохранённого текста")
											}
										};
										g("wtxt").onclick = function() {
											l.txt ? alert(l.txt) : alert("Нет сохранённого текста")
										};
										g("tupd").onclick = function() {
											var lh = s[dlh.split("#")[0]];
											if (!lh || lh == "") {
												var lpp = dlh.split("forum=")[1].match(/.*&topic=\d+/);
												lpp = (l[lpp]) ? l[lpp].split(",") : [];
												var mx = (lpp.length == 3) ? lpp[2] : 20;
												if (acp == mx) {
													alert("На этой странице максимальное количество постов!");
													return
												};
												g("tupd").innerText = "Таймер запущен";
												s[dlh.split("#")[0]] = acp;
												updt = l.ttime;
												upd()
											} else {
												rss(dlh.split("#")[0]);
												g("tupd").innerText = "Таймер остановлен"
											}
										};
										upd();
										var las = l[fas()];
										if (las) {
											g("post").value = las
										};
										pkey();
										if (acp > 0) {
											var o = g("cop"),
												linf = l.inf;
											if (!linf || linf == "true") {
												sd(o, 1);
												l.hlu == "true" || fwh(o);
												l.inf = !0
											};
											var tp = document.title.match(/\[(.+)?\]/);
											tp = "<br>[" + (tp ? tp[1] : 1) + "] - " + document.title.split("::")[1];
											o.innerHTML = "<div id='drag'></div><div id='bltm' title='ЛКМ для получения информации'><p id='ltma'></p><div id='ltm'></div></div><hr><span style='color: #0f0'>" + document.title.split("::")[0].split("- [")[0] + "</span>" + tp + "<hr>" + "Ваших постов - " + cp;
											cp = null;

											function fcp(a, b) {
												o.innerHTML += "<br>";
												for (var i = 0; i < a.split(",")[i] != ""; i++) {
													var to = a.split(",")[i];
													o.innerHTML += "<a class='tpc' " + (b ? b : "") + " name='0' title='Переход к посту " + to + "' href='" + v0 + "'>" + to + "</a>"
												};
												g("cop").onclick = function() {
													if (event.target.className == "tpc" && event.target.name == "0") {
														g(event.target.text).scrollIntoView(!0);
														window.scrollBy(0, -25)
													}
												};
												o.innerHTML += "<hr>"
											};
											s.mpost ? fcp(s.mpost) : o.innerHTML += "<br>";
											o.innerHTML += "<span>Упоминание вашего ника в постах</span> - " + np;
											s.npost ? fcp(s.npost, "style='color:#f00!important'") : o.innerHTML += "<br>";
											o.innerHTML += "Постов на странице - " + acp;
											var b0 = dlh,
												b1 = b0.split("#")[0].split("="),
												sh = 0;
											if (!b0.match("&start=")) {
												b0 = b0.split("&topic")[0] + "&topic=" + b1[b1.length - 1] + "&start=0";
												if (b0.split("#")[1]) {
													b0 += "#" + b0.split("#")[1]
												}
											};
											b1 = b0.split("#")[0].split("=");
											/* невыровненный start (ссылка не на начало страницы): сравниваем по началу страницы,
											   номер поста из записи на этой странице — со сдвигом sh */
											if (b1[b1.length - 2].match(/^\d+&start$/) && /^\d+$/.test(b1[b1.length - 1])) {
												sh = +b1[b1.length - 1] % 20;
												b1[b1.length - 1] = String(+b1[b1.length - 1] - sh)
											};
											var lb1 = l["last&" + b0.match(/forum=(\d*&)/)[1] + b1[b1.length - 2]] || l[b1[b1.length - 2]],
												lk = lb1 ? +lb1.split(",")[1] - sh : 0,
												tl = document.title.match(/(.+?)\s::/)[1];
											if (lb1) {
												var d = dlh.split("#");
												if (b1[b1.length - 1] == lb1.split(",")[0] && g(lk)) {
													if (d[1] == "lt" || d.length == 1) {
														setTimeout(function() {
															g(lk).scrollIntoView(!0);
															window.scrollBy(0, -25)
														}, 50)
													};
													if (l.slpp == "true") {
														var im = document.createElement("div");
														im.id = "lppic";
														im.title = "Последний прочитанный пост";
														iB(pN(g(lk), 1), im)
													} else {
														pN(g(lk), 1).innerHTML += l.slp == "true" ? "<p class='lp00'>последний прочитанный пост</p><br>" : "<p class='lp0'><span class='lp' title='Последний прочитанный пост'>ПРОЧИТАНО!</span></p><br><br>";
														o.innerHTML += "<br>Новых постов на странице - <span style='color: #0f0'>" + (acp - lk) + "</span>"
													};
													mes();
													var lhp = l.hp;
													if (lhp) {
														for (var i = 1; i < lk; i++) {
															var b = pN(g(i), 2);
															sd(pN(b, 4), lhp);
															pN(b, 1).firstChild.lastChild.style.width = "2000px"
														};
														hidep.innerHTML = (lhp == "none") ? "Развернуть" : "Свернуть"
													};
													g("hidep").onclick = function() {
														var a = "none";
														if (hidep.innerHTML == "Развернуть") {
															hidep.innerHTML = "Свернуть";
															a = "block"
														} else {
															hidep.innerHTML = "Развернуть"
														};
														for (var i = 1; i < lk; i++) {
															var b = pN(g(i), 2);
															sd(pN(b, 4), a);
															pN(b, 1).firstChild.lastChild.style.width = "2000px"
														};
														l.hp = a
													}
												} else {
													sd(hidep);
													b1[b1.length - 1] == lb1.split(",")[0] && acp > npp && (o.innerHTML += "<hr><span style='color: #fa0'>Последний прочитанный пост не найден</span>", mes())
												};
												var rf = document.referrer.split("#")[0],
													r1 = rf.split("="),
													h = dlh.split("#"),
													rt = rf.match(/forum=(\d+).*?[?&]topic=(\d+)/),
													ct = dlh.match(/forum=(\d+).*?[?&]topic=(\d+)/);
												if (!/&start=/.test(rf)) {
													/* пришли с первой страницы этой же темы (адрес без &start=) — это start=0, а не номер темы */
													/\/topic\.cgi\?/.test(rf) && rt && ct && rt[1] == ct[1] && rt[2] == ct[2] && (r1[r1.length - 1] = "0")
												} else {
													/* пришли с невыровненной страницы — сравниваем по её началу */
													/^\d+&start$/.test(r1[r1.length - 2] || "") && /^\d+$/.test(r1[r1.length - 1]) && (r1[r1.length - 1] = String(r1[r1.length - 1] - r1[r1.length - 1] % 20))
												};
												if (+b1[b1.length - 1] > +lb1.split(",")[0]) {
													if (r1[r1.length - 1] != lb1.split(",")[0] && !(l.trmk == "true" && h[1] == "rbend")) {
														if (l.ajp == "true" && acp > npp && h[1] == "lt" && !g(h[1])) {
															rul();
															rup();
															location.href = b0.split(b1[b1.length - 2])[0] + b1[b1.length - 2] + "=" + lb1.split(",")[0] + "#" + lb1.split(",")[1]
														};
														if (dlh.match("&start=")) {
															o.innerHTML += "<hr><a id='lp' class='tpc' href=" + b0.split(b1[b1.length - 2])[0] + b1[b1.length - 2] + "=" + lb1.split(',')[0] + "#" + lb1.split(',')[1] + " title='Переход на страницу к последнему прочитанному посту'>Перейти к последнему прочитанному посту</a>"
														}
													} else {
														mes();
														l.trmk == "true" && h[1] == "rbend" && setTimeout(function() {
															var z = g(acp + "");
															z && (z.scrollIntoView(!0), window.scrollBy(0, -25))
														}, 50)
													};
													var ncp = ((+b1[b1.length - 1] + sh + (+acp)) - (+lb1.split(",")[0] + (+lb1.split(",")[1])));
													if (!dlh.match("&start=") && b1[b1.length - 1] != lb1.split(",")[0]) {
														ncp = acp - +lb1.split(",")[1]
													};
													o.innerHTML += "<hr>Новых постов - <span style='color: #f90'>" + ncp + " (возможно)</span>"
												}
											} else {
												acp > npp && (o.innerHTML += "<hr><span style='color: #fa0'>Нет данных посещение этой темы</span>");
												mes()
											};
											if (dlh.match("&start=")) {
												var a1 = document.querySelectorAll(".small b")[0],
													a2 = dlh.split("&start=")[0] + "&start=",
													a3 = a1 && a1.previousElementSibling ? a2 + (+b1[b1.length - 1] - 20) : v0,
													a4 = a1 && a1.nextElementSibling ? a2 + (+b1[b1.length - 1] + 20) : v0;
												o.innerHTML += "<hr><a href='" + a3 + "' class='tpc'>на страницу</a> назад ◄ стрелки ► вперёд <a href='" + a4 + "' class='tpc'>на страницу</a>"
											}
										};
										if (window.innerHeight > 0 && (l.wsp == "true" || l.hsp == "true")) {
											function WH(a) {
												setTimeout(function() {
													var c = document.getElementsByClassName("post"),
														wm = (document.body.offsetWidth * .753),
														n = (l.hhp == "true") ? 1 : 0,
														im = document.getElementsByTagName("IMG");
													for (var i = n; i < c.length; i++) {
														var p = pN(c[i], 1);
														if (p.className !== "wide") {
															var w1 = document.createElement("div");
															w1.className = "wide";
															w1.appendChild(c[i]);
															p.appendChild(w1);
															if (l.wsp == "true") {
																w1.style.width = "0";
																w1.style.width = (parseInt(getComputedStyle(pN(w1, 1)).width) - 12) + "px"
															};
															if (l.hsp == "true") {
																w1.style.maxHeight = "80vh"
															};
															if (w1.scrollHeight - w1.offsetHeight > 0 || w1.scrollWidth - w1.offsetWidth > 0) {
																w1.setAttribute("wide", "")
															}
														}
													};
													c = null;
													if (l.wsp == "true") {
														for (var i = 0; i < im.length; i++) {
															var p = im[i];
															if (p.naturalWidth > wm && p.style.width != "200px") {
																p.style.width = "200px";
																p.outerHTML = "<br><small><b>&nbsp;Размер картинки</b> - " + p.naturalWidth + " x " + p.naturalHeight + "</small><br><a href='" + p.src + "'>" + p.outerHTML + "</a>"
															}
														}
													};
													fsv()
												}, a)
											};
											WH(0);
											document.readyState === "complete" ? WH(2E3) : window.onload = WH(2E3)
										};
										if (l.hlu == "true") {
											function gethlu() {
												falert("Получение онлайн статуса пользователей", 3E3);
												rul();
												rup();
												var xhr = new XMLHttpRequest();
												xhr.onreadystatechange = function() {
													if (xhr.readyState == 4) {
														if (xhr.status == 200) {
															var text = xhr.responseText,
																lu = g_c("amembernamecookie"),
																users = {},
																usinth = [],
																th = location.href.match(/(forum=\d*).*(topic=\d*)/),
																ath = text.match(RegExp(th[1] + ".*?" + th[2], "g")) || [];
															if (!RegExp(lu).test(text)) {
																falert("Ошибка получения онлайн статуса пользователей!", 6E3, 1);
																s.hlu || setTimeout(gethlu, 500);
																s.hlu = "Ошибка"
															} else {
																text.replace(/<a href="profile\.cgi\?action=show&member=.*?">(.*?)<\/a>(.*?)<\/tr>/g, function(a, b, c) {
																	if (c.match(RegExp(th[1] + ".*" + th[2]))) {
																		usinth.push(" <a title='Посмотреть профиль " + b + "' href='profile.cgi?action=show&amp;member=" + b + "' target ='_blank'><span class='link'>" + b + "</span></a>")
																	};
																	users[b.replace(/<.+?>/g, "")] || (users[b.replace(/<.+?>/g, "")] = c.replace(/(.{52})/, "$1<hr>").replace(/(<a)/, "<br>$1"))
																});
																var el = document.querySelectorAll(".m");
																if (users[lu]) {
																	for (var i = 0; i < el.length; i++) {
																		var hlu = pN(el[i], 1).querySelector(".hlu");
																		if (users[el[i].innerText]) {
																			hlu.className = "hlu2";
																			hlu.innerHTML = users[el[i].innerText]
																		} else {
																			hlu.innerHTML = "не в сети"
																		}
																	}
																};
																var a = document.querySelectorAll("td.small[colspan]")[1],
																	b = ath.length + " чел. (гостей: " + (ath.length - usinth.length) + ", форумчан: " + usinth.length + ")";
																if (ath.length > 0) {
																	o.innerHTML += "<hr><span style='color: #fa0'>Тему читают: " + b + "</span><br><span style='color: #0df'>" + usinth + "</span>"
																};
																fwh(o);
																if (a) {
																	a.style.paddingBottom = "5px";
																	pN(a, 3).insertRow(1);
																	pN(a, 3).rows[1].innerHTML = "<td class='tolf' width='30' title='Посетители темы'><img src='http://forum.ru-board.com/board/images/online.gif' alt='Посетители темы'></td><td class='tolf'><b>Эту тему читают: " + b + "</b><br><span id='olf'>" + usinth + "</span></td>"
																}
															};
															xhr = null
														}
													}
												};
												xhr.open("GET", "/whosonline.cgi", !0);
												xhr.send()
											};
											gethlu()
										};
										fqc();
										fres();
										window.addEventListener("resize", function() {
											fres()
										}, !1)
									} else {
										for (var i = 0; i < gp.length; i++) {
											sd(gp[i], "table-row")
										}
									};
									var h = document.body.innerHTML;
									if (dlh.match("post.cgi") && h.match("Новое сообщение добавлено")) {
										dlh = document.querySelector('meta[http-equiv="refresh"]').content;
										rls(fas())
									};
									if (!g("panel")) {
										f.innerHTML += "<div id='panel'><a class='tpc' id='tun' title='Настройки Ru-Board++' href='" + v0 + "'>Настройки</a><br><a class='tpc' id='tupd' title='Таймер обновления страницы' href='" + v0 + "'>Таймер</a><a class='tpc' id='mp' title='Менеджер сохранения данных' href='" + v0 + "'>Данные</a><a class='tpc' id='sscv' title='Скринсейвер' href='" + v0 + "'>Заставка</a></div>";
										if (dlh.match(/show&member/)) {
											var a = document.querySelectorAll("table")[1].querySelectorAll("table")[0],
												n = dlh.match(/member=(.*?)$/)[1],
												nr = a.rows.length,
												ls = l["status&" + n] || "Отсутствует";
											a.insertRow(nr);
											a.rows[nr].innerHTML = "<td width='30%'><b>Описание:</b></td><td><div sts>" + (ls.match(/<.*>/) ? ls : bbto(ls)) + "</div></td>";
											a.rows[nr].setAttribute("bgcolor", "#EEEEEE")
										};
										if (dlh.match(/action=edit|action=reply|action=new/)) {
											var a = document.querySelectorAll("table")[1],
												p = document.querySelector("textarea[name='post']") || g("message"),
												n = dlh.match(/action=new/) ? 6 : 4,
												m = 'Ваш пост';
											if (p == g("message")) {
												a.insertRow(2);
												n = 3;
												m = 'Ваше сообщение';
												p.setAttribute("cols", "105")
											};
											a.insertRow(n);
											a.rows[n].innerHTML = "<td width='30%'><b>" + m + "</b></td><td><div id='ptpost'></div></td>";
											a.rows[n].setAttribute("bgcolor", "#EEEEEE");
											p.rows = 25;
											t1.style.fontSize = "20px";
											t1.style.minHeight = "22px";
											p.addEventListener("keyup", function() {
												g("ptpost").innerHTML = bbto(p.value);
												fstmp(p, g("ptpost"))
											});
											p.addEventListener("input", function() {
												g("ptpost").innerHTML = bbto(p.value);
												fstmp(p, g("ptpost"))
											});
											p.addEventListener("mouseup", function() {
												g("ptpost").innerHTML = bbto(p.value);
												fstmp(p, g("ptpost"))
											});
											document.addEventListener("mouseup", function(e) {
												e = e.target;
												setTimeout(function() {
													g("ptpost").innerHTML = bbto(p.value);
													fstmp(p, g("ptpost"))
												}, 50)
											});
											setTimeout(function() {
												g("ptpost").innerHTML = bbto(p.value)
											}, 150);
											g("ptpost").addEventListener("mouseup", function(e) {
												fsTa(p, window.getSelection() + "")
											})
										};
										if (dlh.match(/action=read/)) {
											document.querySelector(".post").innerHTML = document.querySelector(".post").innerHTML.replace(/\[(more(=|)(.*?))\]/gi, "<div class='dmr'><span>$3</span><div $1>").replace(/\[\/more\]/gi, "</div></div>")
										}
									};
									if (!l.st || l.st.split(":")[1].split(",").length < 15) {
										l.st = [":" + "#ffffff", "#e0e0e0", "#ffffff", "#ffffff", "#000000", "2", "0", "0", "#ffffff", "#dddddd", "#ffffff", "#dddddd", "12", "#000000", "#000000" + ":" + "#c8c8c8", "#bcbcbc", "#e9e9e9", "#ffffff", "#272727", "2", "0", "0", "#eaeaea", "#c0c0c0", "#e8e8e8", "#bebebe", "0", "#000000", "#000000" + ":" + "#7c7c7c", "#e4e4e4", "#c0c0c0", "#4e4e4e", "#ffffff", "2", "0", "0", "#dbdbdb", "#707070", "#dadada", "#707070", "0", "#000000", "#000000" + ":" + "#3f3d38", "#b4b4b4", "#595959", "#020202", "#6affff", "2", "0", "0", "#353535", "#6e6e6e", "#676767", "#383838", "0", "#ffff71", "#6affff" + ":" + "#415c5c", "#ffffff", "#97e8d8", "#adeef1", "#000000", "4", "0", "0", "#bbe0e3", "#6faab3", "#ade1e4", "#2f6066", "0", "#000000", "#000000" + ":" + "#bebebe", "#ffffff", "#e3e0c8", "#f3eacf", "#000000", "0", "1", "1", "#bfbdb0", "#e4e3dc", "#ebe8e0", "#ded6c0", "25", "#000000", "#000000" + ":" + "#cad2cb", "#cad2cb", "#b9d3af", "#92ebb0", "#1a4a34", "4", "0", "1", "#d9e8e2", "#769888", "#edeac9", "#9c8a6b", "0", "#000000", "#000000"]
									};

									function updSel() {
										g("sr").innerHTML = "";
										for (var i = 0; i < l.st.split(":").length; i++) {
											var col = l.st.split(":")[i].split(","),
												t = i + " - Добавленный";
											if (i < 8) {
												t = ["Выбрать цветовую схему", i + " - Белый", i + " - Серый", i + " - Тёмный", i + " - Чёрный", i + " - Бирюзовый", i + " - Серо-песочный", i + " - Фисташковый"][i]
											};
											var c = (col[3] != "#000000") ? col[3] : "#D7C591";
											g("sr").innerHTML += "<option value=" + i + " style='background:" + c + ";color:" + col[4] + "'>" + t + "</option>"
										}
									};
									updSel();
									g("uso").onclick = function() {
										if (g("sr")[g("sr").selectedIndex].value == 0) {
											return
										};
										for (var i = 0; i < tE.length; i++) {
											tE[i].value = l.st.split(":")[g("sr")[g("sr").selectedIndex].value].split(",")[i]
										};
										g("sr").style.background = (bbg.value != "#000000") ? bbg.value : "#D7C591";
										g("sr").style.color = bcol.value;
										cst.style.background = "";
										cst.style.color = "";
										falert("Стиль загружен, можете его применить", 3E3)
									};
									g("sst").onclick = function() {
										l.st += ":" + [cbg.value, ctb.value, ctd.value, bbg.value, bcol.value, ntr.value, ntb.value, ntd.value, datsg1.value, datsg2.value, blg1.value, blg2.value, bstb.value, tcol.value, acol.value];
										updSel();
										falert("Текущий вариант цветовой схемы сохранён", 3E3)
									};
									g("dst").onclick = function() {
										var v = g("sr")[g("sr").selectedIndex].value;
										if (v > 7) {
											var st = l.st;
											l.st = "";
											for (var i = 1; i < st.split(":").length; i++) {
												if (i != v) {
													l.st += ":" + st.split(":")[i]
												}
											};
											updSel();
											falert("Стиль удалён", 3E3)
										} else {
											falert("Предустановленные стили нельзя удалять", 3E3)
										}
									};
									g("ucst").onclick = function() {
										lstl(cst.value)
									};
									g("btov").oninput = function() {
										sbtov.innerText = btov.value;
										l.btov = btov.value
									};
									g("blt").oninput = function() {
										bg.style.opacity = blt.value;
										l.blt = blt.value
									};

									function fujs(a) {
										g("lujs").innerHTML = "";
										var x = [];
										for (var i = 0; i < l.length; i++) {
											var k = l.key(i);
											if (k.match(/^ujs/)) {
												x.push(k)
											}
										};
										x.sort(function(a, b) {
											return (a.match(/^ujs(\d*)/)[1] - b.match(/^ujs(\d*)/)[1])
										});
										for (var i = 0; i < x.length; i++) {
											var n = l[x[i]].match(/@name=(.+)/),
												c = l["c" + x[i]] == "true" ? "lime" : null,
												st = c ? "style='color: " + c + "!important' data='" + c + "'" : "";
											k = x[i].split("ujs")[1];
											g("lujs").innerHTML += "&nbsp;<a class='tpc' id='ujs" + k + "' title='" + (n ? n[1] : 'код ' + (i + 1)) + (!c ? "\nОтключено" : "\nВключено") + "' href='" + v0 + "' " + st + ">" + (i + 1) + "</a>"
										};
										g("lujs").innerHTML += "<p id='nujs' class='red'></p>";
										a && g(a).click();
										var e = g("lujs").querySelectorAll(".tpc");
										for (var i = 0; i < e.length; i++) {
											if (e[i].text != e[i].id.match(/^ujs(\d*)/)[1]) {
												l["ujs" + e[i].text] = l[e[i].id];
												rls(e[i].id);
												rls("c" + e[i].id);
												g(e[i].id).id = "ujs" + e[i].text
											}
										}
									};

									function tujs(a, b) {
										"use strict";
										var er = __rbppRun(a);
										if (!er) {
											l[b] = taujs.value;
											fujs(b)
										} else {
											if (taujs.value.match(/@name=style/) || confirm("Ошибка в коде:\n" + er + "\nСохранить с ошибкой?")) {
												l[b] = taujs.value;
												fujs(b)
											}
										}
									};
									document.onwheel = function(a) {
										WHEEL = 1
									};
									document.onclick = function(a) {
										e = a.target;
										if (dlh.match("topic.cgi")) {
											if (document.designMode == "on") {
												return !1
											};
											if (e.id == "mediaR") {
												sd(mediaR);
												document.body.style.overflow = ""
											};
											if (e.id == "media") {
												sd(media);
												sd(load);
												document.body.style.overflow = ""
											};
											if (e.id == "mpic") {
												return !1
											};
											var Re = /\.(gif|jpg|png|bmp)$/i,
												eh = e.href || pN(e, 1).href;
											if (e.id != "mpic" && event.button == 0 && e.tagName == "IMG" && pN(e, 1).tagName == "A" && pN(e, 1).href.match(Re) && !pN(e, 1).href.match(/:\/\/(pixs.ru|picplus.ru\/ful)/) && !pN(e, 1).href.match("imagevenue.com/img.php")) {
												document.body.style.overflow = "hidden";
												media.innerHTML = "<img id='mpic' src='" + pN(e, 1).href + "' border='0'>";
												fmedia();
												return !1
											};
											if (e.href || (pN(e, 1) && pN(e, 1).href)) {
												if (e.href && e.href.split(".")[1] == dlh.split(".")[1]) {
													rup()
												};
												if (e.href && e.id != "mpic" && event.button == 0 && e.href.match(Re)) {
													document.body.style.overflow = "hidden";
													media.innerHTML = "<img id='mpic' src='" + eh + "' border='0'>";
													fmedia();
													return !1
												};
												if (e.href && e.id != "mpic" && event.button == 0 && e.href.match(/www.youtube|youtu.be/)) {
													eh = eh.replace("youtu.be", "www.youtube.com/embed").replace(/\/watch\?v=|\/v\//, "/embed/");
													var t = eh.split(/\?t=(.+)/);
													if (t.length > 1) {
														var tt = t[1].split(/\D/);
														if (tt.length > 2) {
															eh = t[0] + "?start=" + ((tt[0] * 60) + +tt[1])
														} else {
															eh = t[0] + "?start=" + tt[0]
														}
													};
													media.innerHTML = "<iframe width='854' height='480' src='" + eh + "' id='mpic' frameborder='0' allowfullscreen='1'></iframe>";
													fmedia(1);
													mpic.onload = function() {
														try {
															mpic.contentWindow.document.body.addEventListener("keyup", function(e) {
																e.keyCode == 27 && esc()
															})
														} catch (e) {}
													};
													return !1
												};
												if (l.prel == "true") {
													var ep = (eh == e.href) ? e : pN(e, 1),
														w0;
													if (e.id != "mpic" && event.button == 0 && !eh.match(/^java/) && !ep.id && ep.href != dlh.split("#")[0] + "#") {
														if (!eh.match("ru-board.com") || event.ctrlKey) {
															document.body.style.overflow = "hidden";
															s.pY = window.pageYOffset;
															if (eh.match(/\.(rar|zip|exe|7z|crx)$/i) && !eh.match("http://www.mediafire.com/")) {
																document.body.style.overflow = "";
																return !0
															};
															a.preventDefault();
															a.stopPropagation();
															if (eh.match(/www.mediafire.com|\.zippyshare.com/)) {
																fprop(eh);
																return !1
															};
															media.innerHTML = "<iframe id='mpic' width='" + (window.innerWidth * .9) + "' height='" + (window.innerHeight * .9) + "' src='" + eh + "'></iframe>";
															sd(media, 1);
															sd(load, 1);
															mpic.style.opacity = 0;
															media.style.opacity = 1;
															var SI = setInterval(function() {
																if (mpic.contentWindow.document.querySelector("textarea[name='post']")) {
																	clearInterval(SI);
																	mpic.contentWindow.document.body.onclick = function(e) {
																		if (e.target.value == "Отправить") {
																			setTimeout(function() {
																				location.reload(!0)
																			}, 1e3)
																		}
																	}
																}
															}, 300);
															mpic.onload = function() {
																if (w0) {
																	return !1
																};
																if (eh.match("ru-board.com")) {
																	fmedia(1);
																	window.scrollTo(0, s.pY);
																	rss("pY")
																} else {
																	try {
																		var b = mpic.contentWindow.document.body;
																		if (b.innerHTML && b.innerHTML != "") {
																			fmedia(1);
																			window.scrollTo(0, s.pY);
																			rss("pY");
																			b.onkeydown = function(e) {
																				e.keyCode == 27 && esc()
																			};
																			fzoom(b)
																		} else {
																			fprop(eh)
																		}
																	} catch (e) {
																		fprop(eh)
																	}
																}
															};
															setTimeout(function() {
																!w0 && typeof(mpic) != "undefined" && mpic.style.opacity != 1 && (w0 = !0, fmedia(1))
															}, 500);
															return !1
														}
													}
												}
											};
											if (g("rep0") && g("rep0").style.display == "block") {
												var t = e.value,
													p = g("post0");
												if (!p) {
													return !1
												};
												var start = p.selectionStart,
													end = p.selectionEnd;
												var sp = p.value.substr(start, end - start);
												if (e.className == "tag") {
													p.value = p.value.substr(0, start) + "[" + t + "]" + sp + "[/" + t + "]" + p.value.substr(end)
												};
												if (e.className == "tag2") {
													p.value = p.value.substr(0, start) + "[" + t + "]" + sp + p.value.substr(end)
												};
												if (e.className == "tag3") {
													p.value = p.value.substr(0, start) + t + sp + p.value.substr(end)
												};
												if (e.id == "font") {
													var sf = l.sf ? l.sf : "Verdana";
													if (a.altKey) {
														g("fpr").style.fontFamily = sf;
														g("sft").innerHTML = sf;
														g("fpr").innerHTML = bbto(sp);
														g("fin").value = sf;
														sd(g("bfont"), 1);
														fwh(g("bfont"));
														if (g("fin").value != g("fsr")[g("fsr").selectedIndex].value) {
															g("fsr")[0].selected = !0
														};
														g("fuso").onclick = (function(a, b, c, d) {
															return function() {
																var e = g("fin").value;
																a.value = b + "[" + t + "=" + e + "]" + d + "[/" + t + "]" + c;
																l.sf = e;
																sd(g("bfont"))
															}
														})(p, p.value.substr(0, start), p.value.substr(end), sp);
														g("fclo").onclick = function() {
															sd(g("bfont"))
														};
														g("fsr").onchange = function() {
															var a = g("fsr")[g("fsr").selectedIndex].value;
															g("fin").value = a;
															g("sft").innerHTML = a;
															g("fpr").style.fontFamily = a
														};
														g("fin").onchange = function() {
															g("fpr").style.fontFamily = g("fin").value;
															g("sft").innerHTML = g("fin").value;
															g("fsr")[0].selected = !0
														};
														g("fin").onkeyup = function() {
															g("fpr").style.fontFamily = g("fin").value;
															g("sft").innerHTML = g("fin").value;
															g("fsr")[0].selected = !0
														}
													} else {
														p.value = p.value.substr(0, start) + "[" + t + "=" + sf + "]" + sp + "[/" + t + "]" + p.value.substr(end)
													}
												};
												if (e.id == "ss") {
													sd(g("bss"), 1);
													g("fcss").onclick = function() {
														sd(g("bss"))
													}
												};
												if (e.id == "img") {
													var wi = window.innerWidth,
														hi = window.innerHeight,
														tw = window.screen.availHeight - window.innerHeight;
													var pw = "width=" + (wi * .9) + ", height=" + (hi * .9) + ", top=" + tw + ", left=" + (wi * .05) + ", scrollbars";
													window.open(l.imgh || "http://jpegshare.net/", "", pw)
												}
											};
											if (e.value == "Отправить") {
												rup();
												if (l.sig == "true") {
													if (l.more != "true") {
														more = "";
														more2 = ""
													};
													g("post").value += "[br]" + more + l.tsig + more2
												}
											};
											if (e.text == "Игнорировать") {
												var bp = e.title.split("\n")[0];
												if (l.bl.match(bp)) {
													l.bl = l.bl.replace(bp, "").replace(/\*+|,+/g, ",");
													falert(bp + " удалён из чёрного списка", 2E3)
												} else {
													l.bl += "," + bp;
													falert(bp + " добавлен в чёрный список", 2E3)
												};
												hbl()
											};
											if (e.id == "ignP") {
												var bp = pN(e, 3).querySelector(".post");
												bp.style.display = bp.style.display == "none" ? "inline-block" : "none"
											};
											if (e.text == "Друг") {
												var bp = e.title.split("\n")[0];
												if (l.wl.match(bp)) {
													l.wl = l.wl.replace(bp, "").replace(/\*+|,+/g, ",");
													falert(bp + " удалён из списка друзей", 2E3)
												} else {
													l.wl += "," + bp;
													falert(bp + " добавлен в список друзей", 2E3)
												};
												fwl()
											};
											if (e.text == "Скрыть/Показать") {
												var th = document.querySelector(".post"),
													x1 = pN(th, 1).querySelector(".ign");
												if (th.style.display != "none") {
													sd(th);
													sd(x1, 1)
												} else {
													sd(th, "initial");
													sd(x1)
												}
											};
											if (e.text == "Уведомление") {
												if (confirm("Отправить уведомление?")) {
													rup();
													var d = dlh.split("#")[0] + "#" + e.target,
														t = document.title,
														w = window.open((!s.not ? e.href : "messanger.cgi?action=new&touser=" + g_c("amembernamecookie")), "", "");
													s.not = !0;
													var TM00 = setInterval(function() {
														if (w.document.getElementById("message")) {
															clearInterval(TM00);
															w.document.getElementsByName("msgtitle")[0].value = "Уведомление об ответе";
															w.document.getElementById("message").value = "Я ответил(а) на ваш пост - [url=" + d + "]" + t + "[/url]";
															w.document.querySelector(".button").click();
															var TM = setInterval(function() {
																var c = w && w.document ? w.document.querySelector(".dats").innerText : "";
																if (dlh != e.href && c != "Вы должны полностью заполнить эту форму" && c != "") {
																	clearInterval(TM);
																	alert(c);
																	rss("not");
																	w.close()
																}
															}, 100)
														}
													}, 100)
												};
												return !1
											};
											var p = e.id;
											if (s[p] && p != "iscv") {
												var wi = window.innerWidth,
													hi = window.innerHeight,
													tw = window.screen.availHeight - window.innerHeight;
												var pw = "width=" + (wi * .9) + ", height=" + (hi * .9) + ", top=" + tw + ", left=" + (wi * .05) + ", scrollbars";
												var w = window.open(p, "", pw);
												w.document.write(s[p])
											};
											if (p == "cons") {
												var wi = window.innerWidth,
													hi = window.innerHeight,
													tw = window.screen.availHeight - window.innerHeight;
												var pw = "width=" + (wi * .9) + ", height=" + (hi * .9) + ", top=" + tw + ", left=" + (wi * .05) + ", scrollbars";
												var w = window.open(e.href, "", pw);
												w.onload = function() {
													TM = setInterval(function() {
														if (!w.document) {
															clearInterval(TM)
														};
														if (w.document && w.document.location && w.document.body && (w.document.body.innerHTML.match("Редактирование выполнено") || w.document.body.innerHTML.match("Новое сообщение добавлено"))) {
															clearInterval(TM);
															w.close();
															rup();
															location.reload()
														}
													}, 500)
												};
												return !1
											}
										};
										if (e.id.match(/sp\d*/)) {
											var id = g("sps" + e.id.match(/sp(\d*)/)[1]);
											if (id.getAttribute("spss") == "") {
												id.removeAttribute("spss")
											} else {
												id.setAttribute("spss", "")
											}
										};
										if (e.id == "piu") {
											var bp = e.title.split("\n")[0],
												t = l["status&" + bp] || "",
												a = prompt("Вставьте текст для описания", t);
											if (a) {
												l["status&" + bp] = a
											} else {
												a == "" && delete l["status&" + bp]
											};
											fpiu();
											if (mpm.style.display == "block") {
												sts.click()
											}
										};
										if (e.tagName != "IMG" && e.tagName != "DIV" && e.tagName != "TEXTAREA") {
											if (g("tsms")) {
												pN(g("tsms"), 1).style.position = "";
												sd(g("tsms"))
											}
										};
										if (g("fix_tg_pan") || g("tags_panel")) {
											if (e.title.match(/^Смайлики/)) {
												if (a.altKey) {
													hid_iframe.remove();
													g("tsms").removeAttribute("dr");
													var d = g("tsms").querySelector("#drag");
													d && d.remove();
													g("tsms").style.left = "0";
													g("tsms").style.top = "auto";
													g("tsms").style.bottom = "0";
													finj("f5()");
													pN(g("tsms"), 1).style.position = "relative";
													sd(g("tsms"), 1);
													return !1
												};
												if (a.ctrlKey) {
													hid_iframe.remove();
													finj("f5()");
													g("tsms").setAttribute("dr", "");
													sd(g("tsms"), 1);
													g("tsms").innerHTML = "<div id='drag'></div><hr>" + g("tsms").innerHTML;
													if (g("tsms").style.left == "" || g("tsms").style.left == "0px") {
														g("tsms").style.left = "211px";
														g("tsms").style.top = "auto";
														g("tsms").style.bottom = "100px"
													};
													return !1
												};
												if (l.smo == "true" || a.shiftKey) {
													media.innerHTML = "<iframe id='mpic' width='90%' height='50%' src='" + l.smh + "'></iframe>";
													mpic.style.opacity = 1;
													sd(media, 1);
													media.style.opacity = 1;
													media.style.pointerEvents = "none";
													mpic.style.pointerEvents = "auto"
												};
												setTimeout(function() {
													g("hid_iframe") && (g("hid_iframe").contentWindow.document.body.onclick = function(a) {
														a = a.target;
														if (a.tagName == "IMG" && a.src.match("i.ru-board.com/s")) {
															var b = JSON.parse(l.sms),
																c = a.outerHTML,
																p = document.querySelector("textarea[name='post']") || g("message");
															if (b.indexOf(c) == -1) {
																b.push(c);
																l.sms = JSON.stringify(b);
																finj("f5()")
															};
															if (g("ptpost")) {
																g("ptpost").innerHTML = bbto(p.value);
																fstmp(p, g("ptpost"))
															};
															if (g("post0")) {
																dprew(g("post0").value, "tpost")
															}
														}
													})
												}, 300)
											};
											if (e.title.match(/^Картинка/) && (l.imgo == "true" || a.shiftKey)) {
												media.innerHTML = "<iframe id='mpic' width='90%' height='70%' src='" + l.imgh + "'></iframe>";
												mpic.style.opacity = 1;
												sd(media, 1);
												media.style.opacity = 1;
												media.style.pointerEvents = "none";
												mpic.style.pointerEvents = "auto"
											};
											if (e.title.match(/Цвет шрифта/)) {
												setTimeout(function() {
													g("hid_iframe") && (g("hid_iframe").contentWindow.document.body.onmousedown = function(a) {
														var p = document.querySelector("textarea[name='post']") || g("message");
														setTimeout(function() {
															if (g("post0")) {
																dprew(g("post0").value, "tpost")
															};
															if (p && g("ptpost")) {
																dprew(p.value, "ptpost")
															}
														}, 300)
													})
												}, 300)
											}
										};
										if (e.id.match(/^gour/) && e.href == v0) {
											var eid = e.id;
											if (tm.style.display != "block") {
												tun.click();
												setTimeout(function() {
													g("i" + eid).focus();
													g("i" + eid).value = ""
												}, 500)
											} else {
												g("i" + eid).focus();
												g("i" + eid).value = ""
											}
										};
										if (e.name && e.name.match("del,")) {
											var d = e.name.split(",")[1].split("-"),
												r = d[0] + "&bm=1&topic=" + d[1],
												r2 = "data&" + d[0] + "&" + d[1],
												r3 = d[0] + "&topic=" + d[1];
											if (confirm("Удалить информацию о посещениях темы?")) {
												l.dol ? rls(r) : l[r] && l[r].split(",").length == 3 && (l[r] = l[r].match(/(.*),/)[1]);
												rls(d[1] + "&start");
												rls("last&" + d[0] + "&" + d[1] + "&start");
												rls("sx&" + d[0] + "&" + d[1]);
												e.tagName == "A" && pN(e, 1).remove();
												rls(r2);
												rls("title" + r2.match(/&\d*&\d*/));
												rls("autosave" + r2.match(/&\d*&\d*/));
												l.dol && (rls(r), rls(r3))
											}
										};
										if (e.id == "rdel") {
											var a = prompt('Заменить сообщение на этот текст?', "del");
											if (a) {
												media.innerHTML = "<iframe src='" + e.getAttribute("data-r") + "' id='mpic'></iframe>";
												mpic.onload = function() {
													if (mpic.contentWindow.document.location.href == e.getAttribute("data-r")) {
														mpic.contentWindow.document.body.querySelector("textarea[name='post']").value = a;
														mpic.contentWindow.document.body.querySelector("input[value='Отправить']").click()
													} else {
														var TM = setInterval(function() {
															if (mpic.contentWindow.document.body.innerHTML.match("Редактирование выполнено")) {
																clearInterval(TM);
																falert("Редактирование выполнено", 2E3);
																media.innerHTML = "";
																document.querySelectorAll(".post")[e.getAttribute("data-p")].innerHTML = a
															}
														}, 500)
													}
												}
											}
										};
										if (g("oapp")) {
											oapp.lastChild.innerText = document.querySelectorAll(".ppp").length
										};
										if (e.id == "sertp") {
											sop.checked = !0;
											iser.value = e.getAttribute("data");
											sert.onclick();
											sser.onclick()
										}
									};
									var a = document.querySelectorAll("IMG[title^='Смайлики']");
									for (var i = a.length; i--;) {
										a[i].title += "\n• Панель RB++ (Alt+клик)\n• Драг панель RB++ (Ctrl+клик)\n• Доп. смайлики (Shift+клик)"
									};
									a = document.querySelectorAll("IMG[title^='Картинка']");
									for (var i = a.length; i--;) {
										a[i].title += "\n• Открыть хостинг (Shift+клик)"
									};

									function sel(a) {
										g(a).select()
									};

									function fmark(a, b, c) {
										if (a.length > 0) {
											var expression = new RegExp(a.replace(/([\\\^\$\*\+\?\.\(\):=!\|\{\},\[\]])/g, "\\$&"), "gi"),
												text = "",
												index = [],
												node, tree = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, {
													acceptNode: function(a) {
														return NodeFilter.FILTER_ACCEPT
													}
												}),
												match, matches = [];
											while (node = tree.nextNode()) {
												index.push({
													start: text.length,
													end: text.length + node.textContent.length,
													node: node
												});
												text += node.textContent
											};
											while (match = expression.exec(text)) {
												if (match[0].length != 0) {
													var ranges = [],
														start = match.index,
														end = match.index + match[0].length;
													for (var i = 0; i < index.length; i++) {
														if (start < index[i].end && end > index[i].start) {
															var node = index[i].node,
																range = document.createRange();
															range.setStart(node, start > index[i].start ? start - index[i].start : 0);
															range.setEnd(node, end < index[i].end ? end - index[i].start : index[i].end - index[i].start);
															ranges.push(range)
														}
													};
													matches.push(ranges)
												} else {
													break
												}
											};
											for (var i = 0; i < matches.length; i++) {
												for (var ranges = matches[i], j = 0; j < ranges.length; j++) {
													var p = ranges[j].commonAncestorContainer.parentElement;
													if (p && p.tagName != "TEXTAREA") {
														var range = ranges[j],
															mark = document.createElement("fmar");
														mark.appendChild(range.extractContents());
														range.insertNode(mark);
														if (c) {
															c.scrollTop = c.scrollTop - ((c.getBoundingClientRect().top + 50) - mark.getBoundingClientRect().top)
														}
													}
												}
											}
										}
									};

									function fstmp(a, b) {
										var c = a.value.substring(a.selectionEnd, a.value.length),
											d = a.value.substring(a.selectionStart, a.selectionEnd),
											e = a.value.substring(0, a.selectionStart);
										if (!c.match(/\n/g)) {
											b.scrollTop = b.scrollHeight + 10
										} else if (!e.match(/\n/g)) {
											a.selectionStart > 0 && (b.scrollTop = 0)
										} else if (d != "") {
											fmark(d, b, b)
										}
									};

									function fsfpr() {
										sd(sers, 1);
										sd(serm, 1);
										sd(serc, 1);
										sd(load);
										sel("iser");
										sd(mediaR, 1);
										document.body.style.overflow = "hidden";
										g("sers").innerHTML = "<center>Результаты поиска:</center><br><p>Обработано ссылок:   <span>" + document.querySelector(".post").querySelectorAll("a[href^='topic']").length + "</span></p><p>Найдено ссылок:   <span>" + res.querySelectorAll("tr.dats").length + "</span></p><p>Ошибок при поиске:   <span>0</span></p><br>" + s.sers;
										sers.querySelectorAll("span")[2].textContent = sers.querySelectorAll(".err").length;
										fmark(g("iser").value, g("res"))
									};

									function fsfp(a) {
										var b = document.querySelector(".post").querySelectorAll("a[href^='topic']");
										s.fsfp = 0;
										s.sers = "";
										s.vsfp = g("iser").value;
										for (var i = 0; i < b.length; i++) {
											fxhr(b[i].href, b[i], a, b.length)
										}
									};

									function fxhr(a, b, c, d) {
										var xh = new XMLHttpRequest();
										xh.responseType = "document";
										xh.onerror = function(e) {
											s.fsfp = +s.fsfp + 1;
											s.sers = s.sers + "<p>" + b.outerHTML + " <span class='err'>Ошибка!</span></p>";
											if (+s.fsfp == d) {
												fsfpr()
											}
										};
										xh.onreadystatechange = function() {
											if (xh.readyState == 4) {
												if (xh.status == 200) {
													var h = xh.responseXML.body,
														e = a.split("#"),
														f = e.length > 1 ? h.querySelectorAll(".post")[e[1] - 1].textContent.match(new RegExp(fRegEsc(decodeURIComponent(g("iser").value)), "gi")) : h.textContent.match(new RegExp(fRegEsc(decodeURIComponent(g("iser").value)), "gi"));
													if (f) {
														g("res").innerHTML += "<table width='100%'><tbody><tr class='dats'><td><b>" + b.parentNode.outerHTML + " - совпадений: " + f.length + "</b></td></tr><tr><td class='dats' bgcolor='#EEEEEE'><div class='more' style='display: block;'><hr>" + (e.length > 1 ? h.querySelectorAll(".post")[e[1] - 1].innerHTML : "текст на странице") + "</div></td></tr></tbody></table><br>";
														s.sers = s.sers + "<p>" + b.outerHTML + "   <span>" + f.length + "</span></p>"
													};
													s.fsfp = +s.fsfp + 1;
													xh = null;
													falert("<span style='color: #ff0'>Поиск: " + (Math.floor(100 / d * +s.fsfp)) + "%</span>", 3E3);
													if (+s.fsfp == d) {
														fsfpr()
													}
												} else {
													s.fsfp = +s.fsfp + 1
												}
											}
										};
										xh.open("GET", a, !0);
										xh.send()
									};
									g("sert").onclick = function() {
										var a = window.getSelection();
										if (g("serm").style.display != "block") {
											a != "" && (g("iser").value = a);
											sd(serm, 1);
											sd(serc, 1);
											sd(mediaR, 1);
											g("mediaR").style.opacity = 1;
											g("iser").focus();
											sel("iser")
										} else {
											sd(serm);
											sd(mediaR);
											g("mediaR").style.opacity = 0
										};
										sd(qmenu)
									};
									var a = document.querySelector("a[href*='printtopic']");
									a && (s.vpr = a.href);

									function fstt(a, re) {
										rul();
										rup();
										a = a.toLowerCase();

										function fma(a) {
											if (!!eUC(a.innerHTML.toLowerCase()).match(ex) || !!eUC(a.textContent.toLowerCase()).match(ex)) {
												a.querySelector("table").setAttribute("class", "tb");
												g("res").appendChild(a.childNodes[0])
											}
										};
										var xhr = new XMLHttpRequest(),
											ex;
										try {
											ex = new RegExp(fRegEsc(eUC(a)), "gi")
										} catch (e) {
											function eUC(a) {
												return encodeURIComponent(a)
											};

											function dUC(a) {
												try {
													return decodeURIComponent(a)
												} catch (e) {
													return a
												}
											};
											ex = new RegExp(fRegEsc(eUC(a)), "gi")
										};
										xhr.responseType = "document";
										xhr.onerror = function(e) {
											g("sers").innerHTML = "<center>Ошибка!</center><br>Попробуйте повторить поиск.<br>Отчёт по ошибкам в консоли.";
											console.log("Ошибка поиска:");
											console.log(e);
											sd(sers, 1);
											sd(serm, 1);
											sd(serc, 1);
											sd(load);
											sel("iser")
										};
										if (sfp.checked) {
											fsfp(ex);
											return
										};
										s.vsfp = g("iser").value;
										xhr.onreadystatechange = function() {
											if (xhr.readyState == 4) {
												if (xhr.status == 200) {
													var text = xhr.responseXML.body;
													var pt = text.getElementsByClassName("tb"),
														ep = [],
														h = (re != 0) ? 1 : 0;
													s.pt = +s.pt + pt.length - h;
													falert("<span style='color: #ff0'>Обработано страниц - " + s.pt + "</span>", 5E3);
													if (!!eUC(text.innerHTML.toLowerCase()).match(ex) || !!eUC(text.textContent.toLowerCase()).match(ex)) {
														for (var i = h; i < pt.length; i++) {
															if (sop.checked) {
																(pt[i].querySelector(".m > b") || pt[i].querySelector(".dats > b")).innerText.toLowerCase() == a && (fma(pt[i]))
															} else {
																fma(pt[i])
															}
														};
														ep = g("res").getElementsByClassName("post");
														for (var i = 0; i < ep.length; i++) {
															sd(ep[i], 1)
														};
														setTimeout(function() {
															falert("<span style='color: #ff0'>Найдено постов - " + ep.length + "</span>", 5E3)
														}, 2e3)
													};
													if (pt.length > 499) {
														fstt(a, re + 500)
													} else {
														xhr = null;
														var epp = g("res") && g("res").innerHTML != "" ? eUC(g("res").innerHTML.toLowerCase()).match(ex) || eUC(g("res").textContent.toLowerCase()).match(ex) : [],
															spu = (!!g("res").getElementsByClassName("m").length) ? g("res").getElementsByClassName("m") : g("res").getElementsByClassName("dats"),
															pu = 0;
														for (var i = 0; i < spu.length; i++) {
															if (!!eUC(spu[i].textContent).match(ex)) {
																pu++
															}
														};
														ep = g("res").getElementsByClassName("post");
														pu = (pu > 0) ? "<p class='" + (sop.checked ? "red" : "") + "'>Найдено постов этого пользователя   <span>" + pu + "</span></p>" : "";
														g("sers").innerHTML = "<center>Результаты поиска:</center><br>" + "<p>Общее количество постов в теме   <span>" + s.pt + "</span></p>" + "<p>Найдено постов   <span>" + ep.length + "</span></p>" + "<p>Найдено совпадений   <span>" + epp.length + "</span></p>" + pu;
														sd(sers, 1);
														sd(serm, 1);
														sd(serc, 1);
														sd(load);
														sel("iser");
														if (epp.length == 0) {
															sd(mediaR);
															document.body.style.overflow = ""
														} else {
															if (!sop.checked) {
																if (("" + ex).match("%26")) {
																	ex = new RegExp(fRegEsc(eUC(a)).replace("%26", "%26amp%3B"), "gi");
																	g("res").innerHTML = dUC(eUC(g("res").innerHTML).replace(ex, "<ser>$&</ser>"))
																};
																if (eUC(g("res").innerHTML).match(ex)) {
																	try {
																		g("res").innerHTML = g("res").innerHTML.replace(RegExp(fRegEsc(a), "gi"), "<ser>$&</ser>")
																	} catch (e) {
																		g("res").innerHTML = g("res").innerHTML.replace(ex, "<ser>" + eUC(g("res").innerHTML).match(ex)[0] + "</ser>");
																		g("res").innerHTML = dUC(eUC(g("res").innerHTML).replace(ex, "<ser>" + eUC(g("res").innerHTML).match(ex)[0] + "</ser>"))
																	}
																} else {
																	var en = g("res").getElementsByClassName("post"),
																		ts = eUC(fRegEsc(a)).split("%20"),
																		tsr = "";
																	for (var i = 0; i < ts.length; i++) {
																		tsr = i < ts.length - 1 ? tsr + (ts[i] + ".+") : tsr + ts[i]
																	};
																	tsr = new RegExp(tsr, "gi");
																	for (var i = 0; i < en.length; i++) {
																		if (!eUC(en[i].innerHTML).match(tsr)) {
																			var sind = 0;
																			for (var j = 0; j < ts.length; j++) {
																				var rr = new RegExp(dUC(ts[j]));
																				var ind = (en[i].innerHTML.match(rr)) ? en[i].innerHTML.match(rr).index : 0,
																					et;
																				if (ind > sind) {
																					sind = ind;
																					et = en[i].innerHTML.match(rr);
																					en[i].innerHTML = en[i].innerHTML.replace(dUC(ts[j]), "<ser>" + et + "</ser>")
																				}
																			}
																		}
																	}
																}
															};
															sd(mediaR, 1);
															document.body.style.overflow = "hidden";
															if (!sop.checked) {
																var as = g("res").getElementsByTagName("img"),
																	ni = 0;
																for (var i = 0; i < as.length; i++) {
																	if (!!dUC(as[i].src).match("<ser>")) {
																		if (!!as[i].src.match("http://forum.ru-board.com//%3Cser%3E")) {
																			as[i].src = as[i].src.replace("http://forum.ru-board.com//%3Cser%3E", "").replace("%3Cser%3E", "").replace("%3C/ser%3E", "")
																		};
																		as[i].src = dUC(as[i].src).replace("http://forum.ru-board.com/<ser>", "").replace("<ser>", "").replace("</ser>", "");
																		as[i].style.margin = "6px";
																		as[i].style.boxShadow = "0 0 0 2px #f00, 0 0 0 6px #ff0";
																		ni++
																	}
																};
																if (ni > 0) {
																	g("sers").innerHTML += "<p>Найдено изображений   <span>" + ni + "</span></p>"
																};
																var na = 0
															};
															as = g("res").getElementsByTagName("a");
															for (var i = 0; i < as.length; i++) {
																as[i].setAttribute("target", "_blank");
																if (!sop.checked && !!dUC(as[i].href).match("<ser>")) {
																	if (dUC(as[i].href).match("http://forum.ru-board.com//<ser>")) {
																		as[i].href = dUC(as[i].href).replace("http://forum.ru-board.com//<ser>", "").replace(new RegExp("<ser>", "g"), "").replace(new RegExp("</ser>", "g"), "")
																	};
																	as[i].href = dUC(as[i].href).replace("http://forum.ru-board.com/<ser>", "").replace(new RegExp("<ser>", "g"), "").replace(new RegExp("</ser>", "g"), "");
																	as[i].innerHTML = "<ser>" + as[i].innerHTML + "</ser>";
																	na++
																};
																if (!!as[i].textContent.match("Отправлено:") && as[i].href.match("topic.cgi")) {
																	var ah = as[i].href.match(/(\d*)#(\d*)/),
																		ah1 = as[i].href.match("&start") ? +ah[1] : 0,
																		a3 = ah1 + (+ah[2] || 0),
																		bh = Math.floor(a3 / 20) * 20,
																		ch = a3 % 20 + (s.sxr == "21" && a3 > 20 && bh < 500 && 1);
																	if (1 == ch && "21" == s.sxr && bh != 0 || 0 == ch) {
																		bh -= 20;
																		ch += 20
																	};
																	as[i].href = as[i].href.match(/.*&topic=\d*/) + "&start=" + bh + "#" + ch
																}
															};
															if (!sop.checked) {
																if (na > 0) {
																	g("sers").innerHTML += "<p>Найдено ссылок   <span>" + na + "</span></p>"
																};
																fmark(g("iser").value, g("res"));
																var e = document.querySelector("fmar");
																e && (res.scrollTop = (e.getBoundingClientRect().top - 250))
															};
															rss("sxr");
															rss("pt");
															fqc()
														}
													}
												}
											}
										};
										xhr.open("GET", location.href.match(/.*topic=\d*/) + "&start=" + re + "&all", !0);
										xhr.send()
									};

									function fstp(a) {
										rul();
										rup();
										a = a.toLowerCase();

										function ctb(t, a, b) {
											var te = document.createElement("table");
											te.setAttribute("width", "100%");
											te.setAttribute("class", "tb");
											te.setAttribute("align", "center");
											var tr = te.appendChild(document.createElement("tbody"));
											t.appendChild(te);
											tr.appendChild(a);
											tr.appendChild(b)
										};

										function fm(a, b) {
											if (!!eUC(a.innerHTML.toLowerCase() + b.innerHTML.toLowerCase()).match(ex) || !!eUC(a.textContent.toLowerCase() + b.textContent.toLowerCase()).match(ex)) {
												ctb(g("res"), a, b)
											}
										};
										var xhr = new XMLHttpRequest(),
											ex;
										try {
											ex = new RegExp(fRegEsc(eUC(a)), "gi")
										} catch (e) {
											function eUC(a) {
												return encodeURIComponent(a)
											};

											function dUC(a) {
												try {
													return decodeURIComponent(a)
												} catch (e) {
													return a
												}
											};
											ex = new RegExp(fRegEsc(eUC(a)), "gi")
										};
										if (sfp.checked) {
											fsfp(ex);
											return
										};
										xhr.responseType = "document";
										xhr.onerror = function(e) {
											g("sers").innerHTML = "<center>Ошибка!</center><br>Попробуйте повторить поиск.<br>Отчёт по ошибкам в консоли.";
											console.log("Ошибка поиска:");
											console.log(e);
											sd(sers, 1);
											sd(serm, 1);
											sd(serc, 1);
											sd(load);
											sel("iser")
										};
										xhr.onreadystatechange = function() {
											if (xhr.readyState == 4) {
												if (xhr.status == 200) {
													var text = xhr.responseXML.body.getElementsByTagName("table")[1];
													text.setAttribute("width", "100%");
													var pt = text.querySelectorAll(".dats"),
														ep = [];
													falert("<span style='color: #ff0'>Обработано постов: " + pt.length + "</span>", 5E3);
													if (!!eUC(text.innerHTML.toLowerCase()).match(ex) || !!eUC(text.textContent.toLowerCase()).match(ex)) {
														for (var i = 0; i < pt.length; i++) {
															if (sop.checked) {
																pt[i].innerText.toLowerCase().match(a) && (fm(pt[i], pt[i].nextElementSibling))
															} else {
																fm(pt[i], pt[i].nextElementSibling)
															}
														};
														ep = g("res").getElementsByClassName("post");
														for (var i = 0; i < ep.length; i++) {
															sd(ep[i], 1)
														};
														setTimeout(function() {
															falert("<span style='color: #ff0'>Найдено постов - " + ep.length + "</span>", 5E3)
														}, 2e3);
														var px = g("res").querySelectorAll("IMG[src='1px.gif']");
														for (var i = px.length; i--;) {
															px[i].remove()
														};
														var td = g("res").getElementsByTagName("td");
														for (var i = 0; i < td.length; i++) {
															td[i].className || (td[i].className = "poster")
														}
													};
													xhr = null;
													var epp = g("res") && g("res").innerHTML != "" ? eUC(g("res").innerHTML.toLowerCase()).match(ex) || eUC(g("res").textContent.toLowerCase()).match(ex) : [],
														spu = g("res").getElementsByClassName("poster"),
														pu = 0;
													for (var i = 0; i < spu.length; i++) {
														if (!!eUC(spu[i].textContent).match(ex) && pN(spu[i], 1).className == "dats") {
															pu++
														}
													};
													pu = (pu > 0) ? "<p class='" + (sop.checked ? "red" : "") + "'>Найдено постов этого пользователя   <span>" + pu + "</span></p>" : "";
													g("sers").innerHTML = "<center>Результаты поиска:</center><br>" + "<p>Общее количество постов в теме   <span>" + pt.length + "</span></p>" + "<p>Найдено постов   <span>" + ep.length + "</span></p>" + "<p>Найдено совпадений   <span>" + epp.length + "</span></p>" + pu;
													sd(sers, 1);
													sd(serm, 1);
													sd(serc, 1);
													sd(load);
													sel("iser");
													if (epp.length == 0) {
														sd(mediaR);
														document.body.style.overflow = ""
													} else {
														if (!sop.checked) {
															if (("" + ex).match("%26")) {
																ex = new RegExp(fRegEsc(eUC(a)).replace("%26", "%26amp%3B"), "gi");
																g("res").innerHTML = dUC(eUC(g("res").innerHTML).replace(ex, "<ser>$&</ser>"))
															};
															if (eUC(g("res").innerHTML).match(ex)) {
																try {
																	g("res").innerHTML = g("res").innerHTML.replace(RegExp(fRegEsc(a), "gi"), "<ser>$&</ser>")
																} catch (e) {
																	g("res").innerHTML = dUC(eUC(g("res").innerHTML).replace(ex, "<ser>" + eUC(g("res").innerHTML).match(ex)[0] + "</ser>"))
																}
															} else {
																var tc = g("res").getElementsByTagName("*");
																for (var i = 0; i < tc.length; i++) {
																	if (eUC(tc[i].textContent).match(ex)) {
																		tc[i].style.border = "2px solid #f00"
																	}
																}
															};
															var as = g("res").getElementsByTagName("img"),
																ni = 0;
															for (var i = 0; i < as.length; i++) {
																if (!!dUC(as[i].src).match("<ser>")) {
																	if (!!as[i].src.match("http://forum.ru-board.com//%3Cser%3E")) {
																		as[i].src = as[i].src.replace("http://forum.ru-board.com//%3Cser%3E", "").replace("%3Cser%3E", "").replace("%3C/ser%3E", "")
																	};
																	as[i].src = dUC(as[i].src).replace("http://forum.ru-board.com/<ser>", "").replace("<ser>", "").replace("</ser>", "");
																	as[i].style.margin = "6px";
																	as[i].style.boxShadow = "0 0 0 2px #f00, 0 0 0 6px #ff0";
																	ni++
																}
															};
															if (ni > 0) {
																g("sers").innerHTML += "<p>Найдено изображений   <span>" + ni + "</span></p>"
															}
														};
														sd(mediaR, 1);
														document.body.style.overflow = "hidden";
														if (!sop.checked) {
															var na = 0,
																as = g("res").getElementsByTagName("a");
															for (var i = 0; i < as.length; i++) {
																if (dUC(as[i].href).match("<ser>")) {
																	if (dUC(as[i].href).match("http://forum.ru-board.com//<ser>")) {
																		as[i].href = dUC(as[i].href).replace("http://forum.ru-board.com//<ser>", "").replace(new RegExp("<ser>", "g"), "").replace(new RegExp("</ser>", "g"), "")
																	};
																	as[i].href = dUC(as[i].href).replace("http://forum.ru-board.com/<ser>", "").replace(new RegExp("<ser>", "g"), "").replace(new RegExp("</ser>", "g"), "");
																	as[i].innerHTML = "<ser>" + as[i].innerHTML + "</ser>";
																	na++
																}
															};
															if (na > 0) {
																g("sers").innerHTML += "<p>Найдено ссылок   <span>" + na + "</span></p>"
															};
															fmark(g("iser").value, g("res"));
															var e = document.querySelector("fmar");
															e && (res.scrollTop = (e.getBoundingClientRect().top - 250))
														}
													}
												}
											}
										};
										xhr.open("GET", s.vpr, !0);
										xhr.send();
										falert("<span style='color: #ff0'>Поиск на странице для печати...</span>", 5E3)
									};
									if (dlh.match("postno=1$")) {
										g("panel").innerHTML += "<a class='tpc' id='stxt' title='Сохранить текст поста' href='" + v0 + "'>Сохранить</a><a class='tpc' id='ltxt' title='Вставить сохранённый текст в форму ответа, добавлением' href='" + v0 + "'>Вставить</a><a class='tpc' id='wtxt' title='Просмотр сохранённого текста' href='" + v0 + "'>Просмотр</a>";
										g("stxt").onclick = function() {
											var t = new Date();
											l["edit&" + dlh] = "@дата сохранения - " + t.toLocaleDateString() + " - " + t.toTimeString().substr(0, 8) + "@\n@Название темы - " + document.title + "@\n@Адрес - " + location.href + "@\n\n" + document.querySelector("textarea[name=post]").value;
											alert("Сохранено\n\n" + l["edit&" + dlh])
										};
										g("ltxt").onclick = function() {
											l["edit&" + dlh] ? fitc(document.querySelector("textarea[name=post]"), l["edit&" + dlh].replace(/@.*?@(\n\n|\n)/g, "")) : alert("Нет сохранённого текста")
										};
										g("wtxt").onclick = function() {
											l["edit&" + dlh] ? alert(l["edit&" + dlh]) : alert("Нет сохранённого текста")
										}
									};
									if (dlh.match(/action=edit|action=reply/)) {
										var a = document.createElement("a");
										a.className = "tpc";
										a.id = "wam";
										a.title = "Поиск тега more в тексте";
										a.href = v0;
										a.textContent = "More";
										g("panel").appendChild(a);
										g("wam").onclick = function() {
											fsam()
										}
									};
									if (dlh.match(/\?action=(in|out)box/)) {
										g("panel").innerHTML += "<a class='tpc' id='sum' title='Выбрать сообщения одного отправителя' href='" + v0 + "'>Выбрать</a>";
										g("sum").onclick = function() {
											var a = document.querySelectorAll("tr.dats"),
												b = prompt("Укажите ник отправителя и нажмите \"OK\" для сбора его сообщений.", ""),
												c = 0;
											if (b) {
												for (var i = a.length - 1; i > 0; i--) {
													if (a[i].querySelector("a").text != b) {
														a[i].remove()
													} else {
														c++
													}
												};
												alert("Найдено сообщений от " + b + " - " + c)
											}
										};
										if (location.hash) {
											var hs = location.hash.split("#")[1],
												a = document.querySelectorAll("tr.dats");
											for (var i = a.length - 1; i > 0; i--) {
												if (hs == "new") {
													if (a[i].querySelectorAll("td:nth-child(5) b").length == 0) {
														a[i].remove()
													}
												} else {
													if (a[i].querySelector("a").text != hs) {
														a[i].remove()
													}
												}
											}
										};
										document.querySelector("a[href*='inbox']").style.display = "initial"
									};
									g("bie").onclick = function() {
										if (g("imex").style.display != "block") {
											sd(imex, 1)
										} else {
											sd(imex)
										}
									};
									/* Экспорт. Чья запись: 1 — тема (отметки о прочитанном, размер страницы, название), 2 — известная настройка,
									   0 — всё прочее (черновики, шапки, данные входа, копии, служебное, чужие ключи форума): только в полном файле.
									   Новую настройку добавлять в EXS, иначе в «Только настройки» она не попадёт. */
									var EXS = ("acss acol ajp bbg bcol bgour bigp bl blast blg1 blg2 blt box bstb bto btov cap cbg col1 col2 cser css ctb ctd cv datsg1 datsg2 dol gnav hfp hgp hhp hlu hp hsp htp ifrd imgh imgo inf " +
										"iqm iscv logo more nbp0 nbp0c ncb nhdr nmor noav nosing ntb ntd ntr opac out pic prel prep rl429 sf sig slp slpp smh smo sms st stb stc sud tcol trmk tsig ttime udh wl wsp").split(" ");

									function exk(k) {
										if (/^(data|last|title|sx)&/.test(k) || /^\d+&start$/.test(k) || /^\d+&(.*&)?topic=\d+(&|$)/.test(k)) return 1;
										return EXS.indexOf(k) > -1 || /^(gour\d+t?|c?ujs\d+|status&.+)$/.test(k) ? 2 : 0
									};

									/* t: 0 — всё хранилище, кроме копии данных окна расширения (у него свой экспорт), 1 — темы, 2 — настройки; n — имя файла */
									function exf(t, n) {
										var o = {},
											b = "";
										for (var i = 0; i < l.length; i++) {
											var k = l.key(i);
											if (t ? exk(k) != t : k == "back" || k == "tback") continue;
											o[k] = l.getItem(k);
											t != 1 && o[k].length > 1E5 && (b += "\n" + k + " — " + o[k].length)
										};
										var c = document.createElement("a"),
											d = window.URL || window.webkitURL;
										c.href = "data:Application/plain," + encodeURIComponent(JSON.stringify(o));
										c.setAttribute("download", n);
										c.click();
										d.revokeObjectURL(c.href);
										b && alert("Файл сохранён. Есть очень большие записи (имя — размер в символах):\n" + b)
									};
									g("savef").onclick = function() {
										exf(0, "Ru-Board++Forum(settings).txt")
									};
									g("savefs").onclick = function() {
										exf(2, "Ru-Board++Forum(only settings).txt")
									};
									g("saveft").onclick = function() {
										exf(1, "Ru-Board++Forum(only topics).txt")
									};
									g("loadt").onclick = function() {
										if (tal.value != "") {
											var t = JSON.parse(tal.value);
											Object.keys(t).forEach(function(k) {
												l[k] = t[k]
											});
											setTimeout(function() {
												location.reload(!0)
											}, 300)
										}
									};
									g("files").onchange = function(e) {
										var file = e.target.files[0],
											t = new Date(file.lastModified),
											d = t.toLocaleDateString() + " - " + t.toTimeString().substr(0, 8);
										g("datafile").innerHTML = d;
										g("datasave").style.opacity = 1;
										if (file.size && file.type == "text/plain") {
											var reader = new FileReader();
											reader.onloadend = function(e) {
												tal.value = e.target.result
											};
											reader.readAsText(file)
										}
									};
									g("sser").onclick = function() {
										if (g("iser").value != "") {
											var v = g("iser").value;
											mediaR.innerHTML = "<div id='res'></div>";
											sd(load, 1);
											sd(serm);
											mediaR.style.pointerEvents = "auto";
											l.cser == "true" ? fstp(v) : (sxr(), fstt(v, 0))
										}
									};
									g("serm").onchange = function(e) {
										if (sop.checked) {
											sfp.checked = !1
										};
										if (sfp.checked) {
											sop.checked = !1
										}
									};
									g("mujs").onclick = function() {
										var d = g("ujsm");
										if (d.style.display == "block") {
											document.body.style.overflow = "";
											anim(d, 1);
											return
										};
										anim(d, 0);
										document.body.style.overflow = "hidden";
										fujs();
										taujs.style.maxHeight = (window.innerHeight * .6) + "px"
									};
									g("ujsm").onclick = function() {
										var t = event.target;
										if (t.id.match(/^ujs\d/)) {
											taujs.value = l[t.id];
											taujs.style.height = "30px";
											taujs.style.height = taujs.scrollHeight + 4 + "px";
											nujs.title = t.id;
											taujs.focus();
											var n = l[t.id].match(/@name=(.+)/),
												c = n[1] != "style" ? "<input type='checkbox' id='c" + t.id + "' title='вкл/выкл'></input>" : "<br>";
											g("nujs").innerHTML = "Код " + t.text + " " + (n ? "- " + n[1] : "") + "<br>" + c;
											c = g("nujs").querySelector("input");
											c && (c.onclick = function() {
												this.checked ? l[this.id] = !0 : l[this.id] = !1;
												fujs(this.id.match(/.(.*)/)[1])
											}, c.checked = l[c.id] == "true" ? !0 : !1)
										};
										if (t.id == "adujs") {
											if (taujs.value != "") {
												var cl = 1,
													n = 1,
													lt = g("lujs").lastChild.previousSibling;
												lt && (cl = (+lt.text + 1), n = +lt.id.split(/ujs/)[1] + 1);
												confirm("Добавить новую запись? - " + cl) && tujs(taujs.value, "ujs" + n)
											} else {
												alert("Нет кода!")
											}
										};
										var x = nujs.title;
										if (t.id == "saujs") {
											if (x) {
												confirm("Сохранить в текущую запись? - " + g(x).text) && tujs(taujs.value, x)
											} else {
												alert("Запись не выбрана!")
											}
										};
										if (t.id == "deujs") {
											if (x) {
												if (confirm("Удалить текущую запись? - " + g(x).text)) {
													rls(x);
													rls("c" + x);
													fujs();
													g("taujs").value = "//@name=новый код или новый стиль - //@name=style\n\nalert(\"Привет мир!\")"
												}
											} else {
												alert("Запись не выбрана!")
											}
										};
										if (t.id == "ujsmcl") {
											document.body.style.overflow = "";
											anim(g("ujsm"), 1)
										}
									};
									g("tun").onclick = function() {
										var d = g("tm");
										if (d.style.display == "block") {
											document.body.style.overflow = "";
											anim(d, 1);
											return
										};
										document.body.style.overflow = "hidden";
										anim(d, 0);
										[blt, cbg, ctb, ctd, bbg, bcol, datsg1, datsg2, blg1, blg2, tcol, acol, cap, ntr, ntb, ntd, ttime, bstb, smh, imgh, sud, stb, stc].forEach(function(k) {
											k.value = l[k.id]
										});
										var b = ["iscv", "prel", "prep", "smo", "imgo", "cser", "noav", "nosing", "bigp", "iqm", "bto", "blast", "ajp", "inf", "hlu", "slpp", "slp", "pic", "out", "opac", "logo", "nbp0", "nbp0c", "hfp", "hgp", "wsp", "hsp", "hhp", "udh", "ifrd", "ncb", "gnav", "nhdr", "trmk", "rl429"];
										[iscv, prel, prep, smo, imgo, cser, noav, nosing, bigp, iqm, bto, blast, ajp, cbt, hlu, slpp, slp, ipic, outz, iopac, ilogo, hp0, hp0c, hfp, hgp, wsp, hsp, hhp, udh, ifrd, ncb, gnav, nhdr, trmk, rl429].forEach(function(a, i) {
											a.checked = l[b[i]] == "true" ? !0 : !1
										});
										if (slpp.checked) {
											slp.style.opacity = ".3";
											slp.style.pointerEvents = "none"
										} else {
											slp.style.opacity = "1";
											slp.style.pointerEvents = "auto"
										};
										btov.value = l.btov || 0.2;
										sbtov.innerText = btov.value;
										for (var i = 1; i <= +l.bgour; i++) {
											g("igour" + i).value = l["gour" + i] || "";
											g("igour" + i + "t").value = l["gour" + i + "t"] || ""
										};
										tacss.value = l.css || "";
										box.checked = l.box == "true" || +l.box ? !0 : !1; + l.acss > 0 && acsst.length > 0 && g("css" + l.acss) && (g("css" + l.acss).checked = !0); + l.box && (box.nextSibling.innerHTML = " Показывать сообщения о почте<span class='red'> (пауза на " + l.box + " стр.)</span>");
										var lc1 = l.col1;
										if (lc1) {
											cb1.value = lc1.split(",")[0];
											cc1.value = lc1.split(",")[1]
										};
										var lc2 = l.col2;
										if (lc2) {
											cb2.value = lc2.split(",")[0];
											cc2.value = lc2.split(",")[1]
										};
										lcst();
										var st = l.st.split(":");
										for (var i = 0; i < st.length; i++) {
											if (cst.value == st[i]) {
												g("sr").selectedIndex = i;
												var c = st[i].split(",");
												sr.style.background = (c[3] != "#000000") ? c[3] : "#D7C591";
												sr.style.color = c[4]
											} else {
												cst.style.background = (bbg.value != "#000000") ? bbg.value : "#D7C591";
												cst.style.color = bcol.value
											}
										}
									};
									g("tm1").onclick = function(e) {
										e = e.target;
										if (e.name == "acss") {
											l.acss = e.checked ? e.id.match(/\d+/)[0] : 0;
											for (var i = 1; i < acsst.length; i++) {
												if ("css" + [i] != e.id) {
													g("css" + [i]).checked = !1
												}
											}
										};
										if (slpp.checked) {
											slp.style.opacity = ".3";
											slp.style.pointerEvents = "none"
										} else {
											slp.style.opacity = "1";
											slp.style.pointerEvents = "auto"
										}
									};
									g("agour").onclick = function(e) {
										var a = +l.bgour + 1,
											b = document.createElement("div");
										g("dgour").style.display = "";
										g("pgour").insertAdjacentHTML("beforeend", "<div id='bbgour" + a + "'><a class='tpc' id='gour" + a + "' title='Переход к странице' href='" + v0 + "'><span class='webd'>8</span></a></div>");
										lsert();
										b.id = "bfigour" + a;
										b.innerHTML = "<b>адрес:</b><input type='text' style='width: 400px' id='igour" + a + "' title='Адрес для перехода'><b> Название:</b><input type='text' style='width: 300px' id='igour" + a + "t' title='Подсказка для ссылки'>";
										g("ngour").appendChild(b);
										l.bgour = a
									};
									g("dgour").onclick = function(e) {
										var a = +l.bgour;
										g("bfigour" + a).remove();
										g("bbgour" + a).remove();
										rls("gour" + a);
										rls("gour" + a + "t");
										l.bgour = a - 1;
										if (a == 4) {
											g("dgour").style.display = "none"
										}
									};
									g("tmco").onclick = function() {
										l.inf = cbt.checked;
										l.pic = ipic.checked;
										l.out = outz.checked;
										l.opac = iopac.checked;
										l.logo = ilogo.checked;
										l.nbp0 = hp0.checked;
										l.nbp0c = hp0c.checked;
										[hlu, box, slpp, slp, ajp, hfp, hgp, wsp, hsp, hhp, iscv, prel, prep, smo, imgo, cser, udh, noav, nosing, bigp, blast, iqm, bto, ifrd, ncb, gnav, nhdr, trmk, rl429].forEach(function(k) {
											l[k.id] = k.checked
										});
										l.prep == "true" && finj("f6()"); + l.box || (box.nextSibling.innerHTML = " Показывать сообщения о почте");
										l.smh = smh.value != "" ? smh.value : "http://smilies.ru-board.com/index.cgi?action=smile";
										l.imgh = imgh.value != "" ? imgh.value : "http://jpegshare.net/";
										for (var i = 1; i <= +l.bgour; i++) {
											var b = g("igour" + i);
											if (b.value != "") {
												l["gour" + i] = b.value;
												g("gour" + i).href = b.value
											} else {
												l["gour" + i] = v0
											};
											var c = g("igour" + i + "t");
											if (c.value != "") {
												l["gour" + i + "t"] = c.value;
												g("gour" + i).innerHTML = "<span class='webd'>8</span>" + c.value;
												g("gour" + i).title = c.value
											} else {
												l["gour" + i + "t"] = "Переход к странице"
											}
										};
										if (tacss.value != "") {
											l.css = tacss.value
										} else {
											rls("css")
										};
										if (ttime.value != "") {
											l.ttime = ttime.value
										};
										[cbg, ctb, ctd, bbg, bcol, datsg1, datsg2, blg1, blg2, tcol, acol, cap, blt, stb, stc].forEach(function(k) {
											(k.value != "#000000") ? l[k.id] = k.value: rls(k.id)
										});
										[ntr, ntb, ntd, bstb, sud].forEach(function(k) {
											(k.value != "") ? l[k.id] = k.value: rls(k.id)
										});
										l.udh == "true" ? fudh() : fudc();
										var b1 = cb1.value,
											c1 = cc1.value,
											b2 = cb2.value,
											c2 = cc2.value;
										if (b1 != "#000000" || c1 != "#000000") {
											l.col1 = [b1, c1]
										} else {
											rls("col1")
										};
										if (b2 != "#000000" || c2 != "#000000") {
											l.col2 = [b2, c2]
										} else {
											rls("col2")
										};
										tstyle();
										lcst();
										falert("Сохранено", 2E3)
									};
									g("tmcl").onclick = function() {
										document.body.style.overflow = "";
										anim(g("tm"), 1)
									};
									g("cbc0").onclick = function() {
										rls("col1", "col2", "cv");
										[cb1, cc1, cb2, cc2, cap].forEach(function(a) {
											a.value = "#000000"
										});
										falert("Настройки сброшены", 2E3)
									};
									g("cbc1").onclick = function() {
										rls("cbg", "ctb", "ctd", "bbg", "bcol", "ntr", "ntb", "ntd", "datsg1", "datsg2", "blg1", "blg2", "bstb", "tcol", "acol");
										ntr.value = "";
										ntb.value = "";
										ntd.value = "";
										bstb.value = "";
										[cbg, ctb, ctd, bbg, bcol, datsg1, datsg2, blg1, blg2, tcol, acol, ].forEach(function(a) {
											a.value = "#000000"
										})
									};
									g("cbr").onclick = function() {
										g("d0").innerHTML = g_c("amembernamecookie");
										g("d3").innerHTML = l.ul;
										if (this.checked == !0) {
											l.up = g_c("apasswordcookie");
											l.ul = g_c("amembernamecookie");
											g("cbp").style.pointerEvents = "auto";
											g("cbp").style.opacity = 1;
											g("cbl").style.pointerEvents = "auto";
											g("cbl").style.opacity = 1
										} else {
											l.up = "нет данных";
											l.ul = "нет данных";
											cbl.checked = !1;
											rls("login");
											g("cbp").style.pointerEvents = "none";
											g("cbp").style.opacity = .4;
											g("cbl").style.pointerEvents = "none";
											g("cbl").style.opacity = .4
										};
										g("d1").innerHTML = g_c("apasswordcookie");
										g("d2").innerHTML = l.up;
										g("d3").innerHTML = l.ul
									};
									g("cbp").onclick = function() {
										g("d0").innerHTML = g_c("amembernamecookie");
										g("d3").innerHTML = l.ul;
										if (this.checked == !0) {
											g("cbr").style.pointerEvents = "none";
											g("cbr").style.opacity = .4;
											l.dup = !0;
											document.cookie = "apasswordcookie=нет данных"
										} else {
											rup();
											rls("dup");
											g("cbr").style.pointerEvents = "auto";
											g("cbr").style.opacity = 1
										};
										g("d1").innerHTML = g_c("apasswordcookie");
										g("d2").innerHTML = l.up;
										g("d3").innerHTML = l.ul
									};
									g("cbl").onclick = function() {
										if (this.checked == !0) {
											l.login = !0
										} else {
											rls("login")
										}
									};
									g("dol").onclick = function() {
										if (this.checked == !0) {
											l.dol = !0
										} else {
											rls("dol")
										}
									};
									g("mp").onclick = function() {
										var e = g("mpm");
										if (e.style.display == "block") {
											anim(e, 1);
											return
										};
										anim(e, 0);
										g("d0").innerHTML = g_c("amembernamecookie");
										cbr.checked = (l.up && l.up != "нет данных") ? !0 : !1;
										cbr.checked || (g("cbp").style.pointerEvents = "none", g("cbp").style.opacity = .4, g("cbl").style.pointerEvents = "none", g("cbl").style.opacity = .4);
										cbp.checked = (l.dup) ? !0 : !1;
										cbp.checked && (g("cbr").style.pointerEvents = "none", g("cbr").style.opacity = .4);
										cbl.checked = !!l.login;
										dol.checked = !!l.dol;
										g("d1").innerHTML = g_c("apasswordcookie");
										g("d2").innerHTML = l.up || "нет данных";
										g("d3").innerHTML = l.ul || "нет данных"
									};
									g("mpmcl").onclick = function() {
										anim(g("mpm"), 1);
										g("mdata").style.display = "none"
									};
									if (dlh.match("/forum.cgi")) {
										if (l.acss && +l.acss > 0 && l.nhdr != "true") {
											sd(pt1.previousSibling);
											document.querySelector(".sh1").className = "sh2";
											pN(pt1, 1).appendChild(document.querySelector(".sh2"));
											var tabm = document.querySelector("img[alt*='почта']"),
												tab = document.querySelectorAll("table");
											tabm && (tab[4].querySelector("tr").appendChild(pN(tabm, 2)), tab[3].remove());
											tab = document.querySelectorAll("table");
											sd(tab[1]);
											tab[2].style.marginTop = "-15px";
											if (!tab[6].querySelector("a[href*='show='],a[href*='start=']")) {
												var r = tab[6].querySelector("a[href*='reset']");
												r && tab[5].querySelector("tr").appendChild(pN(r, 1));
												sd(tab[6])
											}
										}
									};
									var rbm = dlh.match(/forum=bm.*/),
										rac = dlh.match(/forum=active.*/),
										rfn = dlh.match(/forum.cgi\?forum=\d+.*/),
										raf = dlh.match(/forum.cgi\?action/);
									if ((rbm || rac || rfn || raf) && document.querySelector(".poster")) {
										var upd0t = document.querySelector("span#upd0, div#lst0");
										if (rbm) {
											function upd2() {
												var lp = s.lpost;
												if (lp && lp != "") {
													if (lp != upd0t.innerText && g_c("amembernamecookie") != pN(upd0t, 2).lastChild.innerText) {
														chrome[roe].sendMessage({
															pls: "1"
														});
														alert("Появились новые ответы.\nДата контрольного поста - " + lp);
														rss("lpost");
														esc()
													} else {
														upds("lpost")
													}
												}
											};
											g("tupd").onclick = function() {
												var lp = s.lpost;
												if (!lp || lp == "") {
													g("tupd").innerText = "Таймер запущен";
													s.lpost = upd0t.innerText;
													updt = l.ttime;
													upd2()
												} else {
													rss("lpost");
													g("tupd").innerText = "Таймер остановлен"
												}
											};

											/* Размер страницы для многостраничных тем в «Закладках». Известный (fsxg) дописывается в запись
											   сразу, без запроса. Неизвестный запрашивается по одной теме, пауза 2,5 с после ответа.
											   Ответ 429 — очередь стоит до следующего захода на страницу. q: [адрес, ключ data&, форум, тема] */
											function xrk(a) {
												var v = l[a[1]],
													z = v && v.length == 18 ? fsxg(a[2], a[3]) : "";
												z && (l[a[1]] = v + "," + z);
												return !v || v.length != 18 || !!z
											};

											function xr(q) {
												for (var i = 0, u = []; i < q.length; i++) {
													xrk(q[i]) || u.push(q[i])
												};
												if (!u.length) return;
												var a = u.shift();
												rul();
												rup();
												var xhr = new XMLHttpRequest();
												xhr.onreadystatechange = function() {
													if (xhr.readyState == 4) {
														if (xhr.status == 200) {
															l["sx&" + a[2] + "&" + a[3]] = (xhr.responseText.match(/class=post/gi)) ? 21 : 20;
															xrk(a)
														};
														xhr.status != 429 && u.length && setTimeout(function() {
															xr(u)
														}, 2500)
													}
												};
												xhr.open("GET", a[0] + "&start=99999", !0);
												xhr.send()
											};
											upd2();
											rss("sxr")
										};
										if (upd0t) {
											if (dlh.match(/=bm$/)) {
												chrome[roe].sendMessage({
													cbm: upd0t.textContent
												})
											};
											var vn = 0,
												x = document.getElementsByClassName("pusto"),
												xq = [];
											for (var i = 0; i < x.length; i++) {
												var r = "http://rss.ru-board.com/rss.cgi?f=" + x[i].firstChild.href.match(/\d{1,3}/),
													p = pN(x[i], 2).childNodes[4];
												p.innerHTML += "<p class='prss'><a title='rss канал темы' class='rss' href='" + r + "&q=" + x[i].firstChild.text.replace(/Chrom'/g, "") + "'>rss</a> | <a title='rss канал раздела' class='rss' href='" + r + "'>rss</a></p>";
												var xf = x[i].firstChild.href.split("forum=")[1].split("#")[0],
													ft = x[i].firstChild.href.match(/forum=(\d*&).*topic=(\d*)/),
													nxf = "data&" + ft[1] + ft[2],
													lxf = l[nxf] || l[xf],
													xd = g("lst" + vn),
													m = x[i].querySelector(".mini"),
													lp = ft[2] + "&start",
													nlp = "last&" + ft[1] + ft[2] + "&start",
													op = l[nlp] || l[lp];
												if (m) {
													var lh = m.childNodes[m.childNodes.length - 2].href;
													if (op) {
														lp = op.split(",");
														x[i].innerHTML += "<div id='pps'><a class='pp' target='_blank' href='" + x[i].firstChild.href.match(/.*forum=/) + xf + "&start=" + lp[0] + "#" + lp[1] + "' title='Последний прочитанный пост" + (lp[3] ? ": №" + lp[1] + "\nСтраница: №" + lp[3] : "") + "\nДата посещения: " + (lp[2] ? lp[2] : "--") + "'>пп</a></div>";
														lh.match(/(\d*)#/)[1] != lp[0] && (x[i].lastChild.innerHTML += "<a class='ps' target='_blank' href='" + lh.split("#")[0] + (l.trmk == "true" ? "#rbend" : "") + "' title='Последняя страница'>►</a>");
														var tx = x[i].querySelector(".pusto > .mini a[href*='=" + lp[0] + "#']");
														tx && (tx.style.borderBottom = "solid 1px #f00", tx.title = "Последний прочитанный пост" + (lp[3] ? ": №" + lp[1] : "") + "\nДата посещения: " + lp[2]);
														x[i].lastChild.innerHTML += "<a class='pd' name='del," + ft[1].match(/\d*/) + "-" + ft[2] + "' href='" + v0 + "' title='удалить информацию'>&nbsp;x&nbsp;</a>"
													};
													rbm && xq.push([x[i].firstChild.href.split("#")[0], nxf, ft[1].match(/\d*/)[0], ft[2]])
												} else {
													if (op) {
														var lq = op.split(",");
														x[i].innerHTML += "<div id='pps'><a class='pp' target='_blank' href='" + x[i].firstChild.href.match(/.*forum=/) + xf + "&start=" + lq[0] + "#" + lq[1] + "' title='Последний прочитанный пост" + (lq[3] ? ": №" + lq[1] + "\nСтраница: №" + lq[3] : "") + "\nДата посещения: " + (lq[2] ? lq[2] : "--") + "'>пп</a><a class='pd' name='del," + ft[1].match(/\d*/) + "-" + ft[2] + "' href='" + v0 + "' title='удалить информацию'>&nbsp;x&nbsp;</a></div>"
													};
													if (rbm) {
														if (l[nxf] && l[nxf].length > 18) {
															l[nxf] = l[nxf].match(/(.*),/)[1]
														};
														if (l.dol) {
															rls(xf)
														} else {
															if (l[xf] && l[xf].length > 18) {
																l[xf] = l[xf].match(/(.*),/)[1]
															}
														}
													}
												};
												if (rbm) {
													if (xd) {
														if (lxf) {
															if (!lxf.match([1, xd.firstChild.innerHTML]) && g_c("amembernamecookie") != pN(xd, 1).lastChild.innerHTML) {
																x[i].style.fontWeight = "bold";
																x[i].style.opacity = "1";
																/* размер страницы (третье поле) сохраняется — иначе xr() заново шлёт start=99999 */
																l[nxf] = frec(0, xd.firstChild.innerHTML, l[nxf]);
																l.dol ? rls(xf) : l[xf] = frec(0, xd.firstChild.innerHTML, l[xf]);
																var qp = x[i].querySelector(".pp"),
																	qs = x[i].querySelector(".ps");
																qp && !pN(qp, 3).previousSibling.innerHTML.match(/topiclocked/g) && (qp.className = "ppp", qs || (qp.onclick = function() {
																	pN(this, 2).style.fontWeight = "normal";
																	this.className = "ppv"
																}))
															}
														} else {
															l[nxf] = [1, xd.firstChild.innerHTML];
															l.dol ? rls(xf) : l[xf] = [1, xd.firstChild.innerHTML]
														}
													};
													vn++
												}
											};
											rbm && setTimeout(function() {
												xr(xq)
											}, 1)
										};
										falert("Поиск новых постов", 0);
										var fm = document.querySelector("form[name='mlist']");
										if (fm) {
											fm.onclick = function() {
												var tp = pN(event.target, 1),
													xc = pN(tp, 1).firstChild,
													xn = tp.childNodes.length - 2;
												if (tp.className == "mini") {
													if (tp.childNodes[xn].innerHTML == event.target.innerHTML) {
														pN(xc, 1).style.fontWeight = "normal"
													}
												} else {
													if (xn < 3 && xc.style && tp.className == "pusto") {
														xc.style.fontWeight = "normal"
													}
												}
											}
										};
										var r = document.querySelector("a[href*='reset']");
										if (r) {
											r.onclick = function(e) {
												e.preventDefault();
												var vn = 0,
													x = document.querySelectorAll("span.pusto");
												for (var i = 0; i < x.length; i++) {
													if (x[i].style.fontWeight == "bold") {
														chrome[roe].sendMessage({
															bm0: x[i].firstChild.href.split("#")[0]
														})
													};
													var xf = x[i].firstChild.href.split("forum=")[1].split("#")[0],
														xd = g("lst" + vn),
														ft = x[i].firstChild.href.match(/forum=(\d*&).*topic=(\d*)/);
													if (xd) {
														/* размер страницы (третье поле, 20/21) сохраняется в обеих записях */
														var nxf = "data&" + ft[1] + ft[2];
														l[nxf] = frec(1, xd.firstChild.innerHTML, l[nxf]);
														l[xf] = frec(1, xd.firstChild.innerHTML, l[xf])
													};
													vn++
												};
												if (confirm("Удалить последний прочитанный пост во всех темах?")) {
													for (var i = l.length; i--;) {
														if (l.key(i).match(/^last&/) || l.key(i).match(/^\d*&start/)) {
															rls(l.key(i))
														}
													}
												};
												location.href = "/forum.cgi?forum=bm&action=reset"
											}
										};
										if (rbm) {
											var cth = document.body.innerHTML.match(/topiclocked/g) || 0;
											document.querySelector("form .tit").innerHTML += ": " + (cth != 0 && "<span class='tred' title='закрытых тем'>" + cth.length + "</span> / " || "") + "<span class='tgreen' title='всего тем на странице'>" + document.querySelectorAll(".poster").length + "</span>";
											var ppp = document.querySelectorAll(".ppp");
											if (ppp.length > 0) {
												document.querySelector("form .tit").innerHTML += "<a id='oapp' title='открыть все с новыми постами' class='tpc' href='" + v0 + "'>►ПП <span style='color:red!important'>" + ppp.length + "</span></a>";
												oapp.onclick = function() {
													var ppp = document.querySelectorAll(".ppp");
													for (var i = 0; i < ppp.length; i++) {
														ppp[i].click()
													};
													oapp.lastChild.innerText = document.querySelectorAll(".ppp").length
												}
											}
										};
										/* Число ответов темы: ячейка строки под заголовком «Ответов» той же таблицы; не нашлось — -1 */
										function frep(tr) {
											var h = pN(tr, 1).querySelectorAll("tr"),
												n = -1;
											for (var i = 0; i < h.length && n < 0; i++) {
												for (var j = 0, k = 0; j < h[i].cells.length; j++) {
													/^\s*Ответов\s*$/.test(h[i].cells[j].textContent) && (n = k);
													k += h[i].cells[j].colSpan
												}
											};
											if (n < 0) return -1;
											for (var j = 0, k = 0; j < tr.cells.length && k < n; j++) {
												k += tr.cells[j].colSpan
											};
											if (k != n || !tr.cells[j]) return -1;
											for (var c = tr.cells[j].childNodes, v = "", i = 0; i < c.length; i++) {
												c[i].className == "prss" || (v += c[i].textContent)
											};
											return /^\s*\d+\s*$/.test(v) ? +v : -1
										};

										/* «Темы прочитаны»: отметка читанных тем до последнего поста, без запросов к форуму */
										function fmkrd() {
											for (var i = 0, q = [], rd = 0, sk = 0, x = document.querySelectorAll("span.pusto"); i < x.length; i++) {
												var a = x[i].firstChild,
													ft = a.href.match(/forum=(\d*&).*topic=(\d*)/),
													op = ft && (l["last&" + ft[1] + ft[2] + "&start"] || l[ft[2] + "&start"]);
												if (!op) continue;
												rd++;
												var m = x[i].querySelector(".mini"),
													tr = pN(x[i], 2),
													r = frep(tr),
													z = fsxg(ft[1].match(/\d*/)[0], ft[2]),
													p = m ? (m.childNodes[m.childNodes.length - 2].href || "").match(/start=(\d+)/) : [0, 0],
													st = p ? +p[1] : 0,
													n = r + 1 - st;
												if (r < 0 || !p || n < 1) {
													sk++;
													continue
												};
												z == "21" && st > 0 && n++;
												n = Math.min(n, +z || 20);
												op = op.split(",");
												var fw = st > +op[0] || st == +op[0] && n > +op[1];
												(fw || rbm && x[i].style.fontWeight == "bold") && q.push({
													x: x[i], a: a, ft: ft, m: m, tr: tr, z: z, st: st, n: n, fw: fw
												})
											};
											sk = sk ? "\nПропущено тем (не удалось определить последний пост): " + sk : "";
											if (!q.length) {
												alert((!rd ? "На этой странице нет тем, которые вы уже читали." : sk ? "Отмечать нечего." : "Все читанные темы на этой странице уже отмечены до конца.") + sk);
												return
											};
											if (!confirm("Отметить прочитанными до конца тем: " + q.length + "?" + sk)) return;
											q.forEach(function(t) {
												var ft = t.ft,
													id = ft[1] + ft[2],
													xf = t.a.href.split("forum=")[1].split("#")[0],
													at = new Date(),
													pg = t.st / 20 + 1,
													tl = t.a.text + (t.m ? " - [" + pg + "]" : ""),
													xd = t.tr.querySelector("[id^='lst']"),
													dt = xd && xd.firstChild,
													dp = dt && dt.textContent.match(/(\d+-\d+-\d+)\s+(\d+:\d+)/);
												if (t.fw) {
													/* формат тот же, что в mes() */
													var v = [t.st, t.n, at.toLocaleDateString() + " - " + at.toTimeString().substr(0, 8), pg],
														u = t.x.querySelectorAll(".mini a"),
														pp = t.x.querySelector(".pp, .ppp, .ppv"),
														tt = "Последний прочитанный пост: №" + t.n;
													l["last&" + id + "&start"] = v;
													l.dol ? rls(ft[2] + "&start") : l[ft[2] + "&start"] = [t.st, t.n];
													l["title&" + id] || (l["title&" + id] = tl);
													if (pp) {
														pp.href = t.a.href.match(/.*forum=/) + xf + "&start=" + t.st + "#" + t.n;
														pp.title = tt + "\nСтраница: №" + pg + "\nДата посещения: " + v[2]
													};
													for (var i = 0; i < u.length; i++) {
														if (u[i].style.borderBottom) {
															u[i].style.borderBottom = "";
															u[i].removeAttribute("title")
														}
													};
													if (u.length) {
														u = u[u.length - 1];
														u.style.borderBottom = "solid 1px #f00";
														u.title = tt + "\nДата посещения: " + v[2]
													}
												};
												var ps = t.x.querySelector(".ps");
												ps && t.fw && ps.remove();
												if (rbm) {
													if (dt) {
														/* размер страницы (третье поле, 20/21) сохраняется в обеих записях, как в обработчике reset */
														var d = dt.innerHTML || dt.textContent;
														l["data&" + id] = frec(1, d, l["data&" + id]);
														l.dol ? rls(xf) : l[xf] = frec(1, d, l[xf])
													};
													t.x.style.fontWeight = "";
													t.x.style.opacity = "";
													var pp = t.x.querySelector(".ppp, .ppv");
													pp && (pp.className = "pp", pp.onclick = null)
												};
												/* запись в фоне: upd только сдвигает вперёд существующую, новую не создаёт */
												dp && chrome[roe].sendMessage({
													upd: 1,
													mk: 1,
													ch: t.a.href.split("#")[0],
													pg: t.st,
													lp: t.n,
													tl: tl,
													dp: dp[2] + " " + dp[1],
													mp: t.z
												})
											});
											g("oapp") && (g("oapp").lastChild.innerText = document.querySelectorAll(".ppp").length)
										};
										if (!rac) {
											g("pgour").insertAdjacentHTML("beforeend", "<div id='mkrd'><a class='tpc' title='Отметить прочитанными до последнего поста темы на этой странице, которые вы уже читали' href='" + v0 + "'><span class='webd'>a</span>Темы прочитаны</a></div>");
											g("mkrd").firstChild.onclick = fmkrd;
											lsert()
										};
										(rac || rfn || raf) && sd(tupd)
									} else {
										acp == 0 && sd(tupd)
									};
									var a = document.querySelector("img[alt*='почта']"),
										c = "messanger.cgi?action=inbox";
									if (a) {
										var xhr = new XMLHttpRequest(),
											pp = chrome.runtime.getURL("pm.png");
										a.src = pp;
										xhr.responseType = "document";
										xhr.onreadystatechange = function() {
											if (xhr.readyState == 4) {
												if (xhr.status == 200) {
													var dr = xhr.responseXML.body.querySelectorAll("tr.dats"),
														bt = "",
														bc = 0,
														pm = xhr.responseXML.body.innerHTML.match(/\<b\>Нет\<\/b\>/gi);
													if (pm && pm.length > 0) {
														pN(a, 2).style.cssText = "width:1px;padding:0 1px;text-align:right";
														a.style.padding = "0";
														a.style.border = "none";
														a.style.background = "none";
														pN(a, 1).href = c + "#new";
														pN(a, 1).style.display = "inline-flex";
														pN(a, 1).innerHTML += "<span class='pts'>" + (l.pm && pm.length > l.pm ? l.pm + "+" + Math.abs(pm.length - +l.pm) : pm.length) + "</span>";
														l.pm = pm.length
													};
													if (l.box == "true" || l.box == "0") {
														media.style.opacity = 1;
														media.innerHTML = "<div id='res'><a href='" + c + "' target='_blank' class='tpc'>Личные сообщения</a><table cellspacing='1' cellpadding='8'></table></div>";
														media.style.pointerEvents = "auto";
														for (var j = 1; j < dr.length && j < 11; j++) {
															var b = dr[j].childNodes;
															if (b[4].firstChild.innerHTML == "Нет") {
																bt += b[1].innerText + " - " + b[2].childNodes[1].text + " - " + b[3].innerText + (b[5].innerText == "Да" ? " - С уведомлением!" : "") + "\n";
																media.firstChild.childNodes[1].innerHTML += "<tr class='dats'>" + b[1].outerHTML + b[2].outerHTML + b[3].outerHTML + (b[5].innerText == "Да" ? "<td><b class='red'>С уведомлением!</b></td></tr>" : "<td> Без уведомления</td></tr>");
																bc++
															}
														};
														bc = bc != 0 ? "Новые личные сообщения - " + bc + "/10\n\n" + bt : "Есть новые сообщения!\n";
														bc == 0 && sd(media);
														confirm(bc + "\nПриостановить оповещение на 10 страниц?") ? (l.box = 10, sd(media)) : (l.box = !0, s.scv && (rss("lpost"), rss(dlh.split("#")[0]), esc(), sd(media, 1)));
														chrome[roe].sendMessage({
															pls: "1"
														})
													} else {
														var us = {},
															el = document.querySelectorAll(".m");
														for (var j = 1; j < dr.length && j < 91; j++) {
															var b = dr[j].childNodes;
															if (b[4].firstChild.innerHTML == "Нет") {
																us[b[1].innerText] = +us[b[1].innerText] + 1 || (us[b[1].innerText] = 1)
															}
														};
														for (var i = 0; i < el.length; i++) {
															var PM = pN(el[i], 1);
															if (us[el[i].innerText]) {
																var aim = document.createElement("div");
																aim.innerHTML = "<a href='" + c + "#" + el[i].innerText + "' target='_blank' style='display:inline-flex'><img src='" + pp + "' style='padding:0px;border:none;background:none;'>" + "<span class='pts'>" + us[el[i].innerText] + "</span></a>";
																aim.style.cssText = "position:absolute;top:0;right:37px";
																PM.appendChild(aim)
															}
														}
													};
													xhr = null
												}
											}
										};
										xhr.open("GET", c, !0);
										xhr.send()
									}; + l.box && (l.box = +l.box - 1);
									l.box == "0" && (l.box = !0);
									document.ondblclick = function(e) {
										e = e.target;
										e.id == "up" && window.scrollTo(0, 0);
										e.id == "down" && window.scrollTo(0, document.body.scrollHeight)
									};

									function fudh() {
										g("up").onmouseover = function() {
											xup = setInterval(function() {
												window.scrollBy(0, -l.sud)
											}, 15)
										};
										g("down").onmouseover = function() {
											xdn = setInterval(function() {
												window.scrollBy(0, +l.sud)
											}, 15)
										};
										g("up").onmousedown = function() {
											window.scrollBy(0, -window.innerHeight * .99)
										};
										g("down").onmousedown = function() {
											window.scrollBy(0, +window.innerHeight * .99)
										}
									};

									function fudc() {
										g("up").onmousedown = function() {
											xup = setInterval(function() {
												window.scrollBy(0, -50)
											}, 10)
										};
										g("down").onmousedown = function() {
											xdn = setInterval(function() {
												window.scrollBy(0, 60)
											}, 10)
										};
										g("up").onmouseover = function() {};
										g("down").onmouseover = function() {}
									};
									l.udh == "true" ? fudh() : fudc();
									g("up").onmouseup = function() {
										window.getSelection().removeAllRanges();
										clearInterval(xup)
									};
									g("down").onmouseup = function() {
										window.getSelection().removeAllRanges();
										clearInterval(xdn)
									};
									g("up").onmouseout = function() {
										clearInterval(xup)
									};
									g("down").onmouseout = function() {
										clearInterval(xdn)
									};
									fsv();
									var tE = [cbg, ctb, ctd, bbg, bcol, ntr, ntb, ntd, datsg1, datsg2, blg1, blg2, bstb, tcol, acol];

									function lstl(a) {
										for (var i = 0; i < tE.length; i++) {
											tE[i].value = a.split(",")[i]
										};
										lcst();
										falert("Стиль загружен, можете его применить.", 3E3)
									};
									g("sscv").onclick = function() {
										s.scv = !0;
										anim(g("bg2"), 0);
										bg2.style.pointerEvents = "auto";
										scv();
										tstyle();
										l.iscv == "true" && nsc();
										falert("Нажатие на Esc (Сверху-слева) отключит заставку!", 4E3)
									};
									g("serc").onclick = function() {
										sd(serm);
										g("mediaR").firstChild && g("mediaR").firstChild.id == "res" || sd(mediaR)
									};
									window.onkeyup = function(e) {
										var a = document.activeElement,
											k = e.keyCode,
											b = document.querySelectorAll(".small b")[0],
											c, d;
										if (a.id == "taujs") {
											taujs.style.height = "30px";
											taujs.style.height = taujs.scrollHeight + 4 + "px"
										};
										if (a.tagName != "TEXTAREA" && a.tagName != "INPUT" && b && b.textContent.match(/\d*/)) {
											c = b.previousElementSibling;
											if (k == 37 && c) {
												rup();
												location.href = c.href
											};
											d = b.nextElementSibling;
											if (k == 39 && d) {
												rup();
												location.href = d.href
											}
										};
										if (a.tagName == "TEXTAREA" && k == 13 && e.ctrlKey) {
											document.getElementsByName("submit")[0].click()
										};
										if (e.ctrlKey) {
											document.designMode = "off"
										}
									};
									g("sts").onclick = function() {
										g("mdata").innerHTML = "Статусы пользователей";
										for (var i = 0, b = 1; i < l.length; i++) {
											if (l.key(i).match(/^status&/)) {
												var a = l.key(i).split("&"),
													c = " <a class='tpc' href='" + v0 + "' id='d" + l.key(i) + "' title='удалить'>x</a>",
													d = "<br><div sps id='sps" + i + "'>" + (l[l.key(i)].match(/<.*>/) ? l[l.key(i)] : bbto(l[l.key(i)])) + "</div>",
													e = "<a id='piu' class='tpc' title='" + a[1] + "\nДобавить / удалить описание' href='javascript:void(0)'>+</a> ",
													f = "<a href='" + v0 + "' class='tpc' id='sp" + i + "' title='свернуть / развернуть'>спойлер</a> ";
												g("mdata").innerHTML += "<hr><a href='http://forum.ru-board.com/profile.cgi?action=show&member=" + a[1] + "' target='_blank'>" + a[1] + "</a><br>" + e + f + c + d;
												b++
											}
										};
										g("mdata").style.display = "block"
									};
									g("bl").onclick = function() {
										g("mdata").innerHTML = "Список игнорируемых<hr>";
										for (var i = 0, a = [], b = l.bl.split(/\*|,/); i < b.length; i++) {
											b[i] != "" && (a.push(b[i]), g("mdata").innerHTML += "<div>" + (a.length) + " <a href='http://forum.ru-board.com/profile.cgi?action=show&member=" + b[i] + "' target='_blank'>" + b[i] + "</a></div>")
										};
										l.bl = a;
										g("mdata").style.display = "block"
									};
									g("wl").onclick = function() {
										g("mdata").innerHTML = "Список друзей<hr>";
										for (var i = 0, a = [], b = l.wl.split(/\*|,/); i < b.length; i++) {
											b[i] != "" && (a.push(b[i]), g("mdata").innerHTML += "<div>" + (a.length) + " <a href='http://forum.ru-board.com/profile.cgi?action=show&member=" + b[i] + "' target='_blank'>" + b[i] + "</a></div>")
										};
										l.wl = a;
										g("mdata").style.display = "block"
									};
									g("edit").onclick = function() {
										g("mdata").innerHTML = "Сохранённые шапки";
										for (var i = 0, b = 1; i < l.length; i++) {
											if (l.key(i).match(/^edit&/)) {
												var a = l[l.key(i)].match(/@.*?@/g),
													c = "<a class='tpc' href='" + v0 + "' id='" + l.key(i) + "' title='сохранить в файл'>" + b + "</a> ",
													d = " <a class='tpc' href='" + v0 + "' id='d" + l.key(i) + "' title='удалить'>x</a>";
												if (a[1]) {
													g("mdata").innerHTML += "<hr>" + c + a[0] + d + "<br><a href='" + a[2].match(/-\s(.*)@/)[1] + "' title='" + a[1].match(/-\s(.*)@/)[1] + "'>" + a[1].match(/-\s(.*?)::/)[1] + "</a>"
												} else {
													g("mdata").innerHTML += "<hr>" + c + a[0] + d
												};
												b++
											}
										};
										g("mdata").style.display = "block"
									};

									function cdt(a) {
										return new Date(a.split(",")[3].replace(/(\d+)\.(\d+)\.(\d+) - (.*)/, "$3/$2/$1 $4"))
									};
									g("last").onclick = function() {
										g("mdata").innerHTML = "Посещённые темы<hr>";
										for (var i = 0, a = []; i < l.length; i++) {
											if (l.key(i).match(/^last&/)) {
												a.push(l.key(i).split("last&")[1] + "," + l[l.key(i)] + (l[l.key(i)].split(",")[2] ? "" : ",0"))
											}
										};
										a.sort(function(a, b) {
											a = cdt(a);
											b = cdt(b);
											return (a < b) ? 1 : (a == b ? 0 : -1)
										});
										for (var i = 0, f = 1; i < a.length; i++) {
											var b = a[i].split(","),
												b0 = b[0].match(/(\d*&)(.*)/);
											c = "/topic.cgi?forum=" + b0[1] + "topic=" + b0[2] + "=" + b[1] + "#" + b[2], d = "<a href='" + c + "' target='_blank' id='l" + f + "'>Ссылка</a>", e = "<a class='tpc' href='" + v0 + "' name='del," + b0[1].match(/\d*/) + "-" + b0[2].match(/\d*/) + "' title='удалить информацию'>x</a> ", h = "title&" + b[0].match(/\d*&\d*/);
											g("mdata").innerHTML += "<div " + (b[3] != 0 ? "title='" + b[3] + "'" : '') + ">" + e + f + " " + d + "</div>";
											frt("l" + f, c, h);
											f++
										};
										g("mdata").style.display = "block"
									};
									document.addEventListener("mousedown", function(e) {
										e = e.target;
										if (e.id == "drag") {
											e.setAttribute("drag", "1")
										}
									});
									document.addEventListener("mouseup", function(e) {
										e = e.target;
										if (e.className == "himg") {
											imgh.focus();
											imgh.value = e.textContent
										};
										if (e.className == "hsm") {
											smh.focus();
											smh.value = e.textContent
										};
										if (e.id.match(/^edit&/)) {
											var a = document.createElement("a"),
												b = l[e.id].split(/@/),
												c = b[3] ? b[3].match(/-\s(.*?)::/)[1] : b[1].match(/-\s(.*)/)[1];
											a.href = "data:text/plain," + l[e.id];
											a.setAttribute("download", c + ".txt");
											a.click();
											a.remove()
										};
										if (e.id.match(/^dedit&/)) {
											confirm("Удалить сохранённую шапку?") && rls(e.id.match(/d(.*)/)[1]);
											if (mpm.style.display == "block") {
												edit.click()
											}
										};
										if (e.id.match(/^dstatus&/)) {
											confirm("Удалить описание для " + e.id.split("&")[1] + "?") && rls(e.id.match(/d(.*)/)[1]);
											if (mpm.style.display == "block") {
												sts.click()
											}
										};
										var b = document.querySelector("#drag[drag]");
										if (b) {
											b.removeAttribute("drag")
										}
									});
									document.addEventListener("mousemove", function(e) {
										var b = document.querySelector("#drag[drag]");
										if (b) {
											var a = b.parentNode,
												w = a.offsetWidth / 2;
											h = a.offsetHeight;
											if (a.id == "rep0") {
												a.style.bottom = (window.innerHeight - (e.y + h - 70)) + "px";
												a.style.left = (e.x - 50) + "px"
											} else if (e.y > 16 && e.x > 16) {
												a.style.bottom = "auto";
												a.style.top = e.y - (b.offsetHeight / 2) + "px";
												a.style.left = (e.x + w - 1 - (b.offsetWidth / 2)) + "px"
											};
											e.preventDefault();
											e.stopPropagation();
											return !1
										};
										var d = e.toElement.parentElement || "";
										(d.id == "tm1" || d.id == "tm") && e.offsetX > parseInt(getComputedStyle(g("tm")).width) - 40 && (g("tm1").className = "scroll") || (g("tm1").className = "")
									});
									window.onwheel = function() {
										sd(cop)
									};
									window.onkeydown = function(e) {
										e.keyCode == 13 && (g("serm").style.display == "block" && g("sser").click());
										e.keyCode == 27 && esc()
									};
									var bn = document.querySelector(".sh1");
									if (bn && pN(bn, 1).childNodes) {
										bn = pN(bn, 1).childNodes;
										for (var i = 0; i < bn.length; i++) {
											if (bn[i].className != "sh1" && bn[i].nodeType == 1) {
												bn[i].setAttribute("class", "bn")
											}
										}
									};
									for (var i = 0; i < l.length; i++) {
										var k = l.key(i);
										if (k.match(/^ujs/)) {
											var er = l["c" + k] == "true" ? __rbppRun(l[k]) : null;
											er && !l[k].match(/@name=style/) && alert("Ошибка в пользовательском коде №" + k.split("ujs")[1] + " :\n" + er)
										}
									};
									(function() {
										var a = document.querySelectorAll(".lgf");
										for (var i = 0; i < a.length; i++) {
											var b = pN(a[i], 3),
												c = b.previousSibling;
											if (b.tagName == "TABLE" && !b.className && c && c.textContent == "Цитата:") {
												b.className = "tlgf"
											}
										}
									})();
									setTimeout(function() {
										l.prep == "true" && finj("f6()")
									}, 500);
									finj("f7()");
									chrome[roe].sendMessage({
										back: 1
									}, function(a) {
										if (!a) return;
										l.back = a.okback;
										l.tback = new Date().toLocaleDateString() + " - " + new Date().toTimeString().substr(0, 8)
									});
									if (document.readyState == "complete") {
										fcT()
									} else {
										document.onreadystatechange = function() {
											if (document.readyState == "complete") {
												fcT()
											}
										}
									};
									if (s.vsfp) {
										fmark(s.vsfp, document.body);
										rss("vsfp")
									};
									for (var i = 0, b = document.querySelectorAll("small b"); i < b.length; i++) {
										b[i].textContent == "Цитата:" && b[i].setAttribute("q", "")
									};
									frul();
									falert("Обработка страницы завершена", 2E3);
									end = 1;
									typeof ltm != "undefined" && (g("ltm").innerHTML += "RB++ завершил обработку страницы за: " + ((Date.now() - sT) / 1e3).toFixed(2) + " сек.<hr><br>");
									if (!!dlh.match(/^h/)) {
										setTimeout(function() {
											rul();
											rup();
											/* Повторный запрос той же страницы убран (1.6.25): ответ не использовался,
											   форум отдаёт страницы с no-store, первый запрос уже был с теми же куками. */
											if (l.tbg2) {
												chrome.storage.local.set({
													/* без копии данных фона: иначе копия окажется внутри копии */
													"backup": JSON.stringify(l, function(k, v) {
														return k == "back" || k == "tback" ? void 0 : v
													})
												})
											}
										}, 1500)
									};
									setTimeout(function() {
										if (typeof wlp != "undefined" && wlp == dlh && !window.location.hash && dlh.match("topic.cgi")) {
											mes();
											var t = "Последний прочитанный пост перезаписан!";
											g("cop").innerHTML += "<hr><span style='color: #f90'>" + t + "</span>";
											falert(t, 2E3);
											fwh(g("cop"))
										}
									}, 2E3)
								} catch (e) {
									if (document.body && end != 1) {
										var db = document.body.innerHTML;
										document.body.style.background = "url(" + chrome.runtime.getURL("er.png") + ")";
										document.body.style.backgroundAttachment = "fixed";
										e = E40 ? document.title : e.message + "<br>" + e.stack;
										try {
											dlh = decodeURIComponent(dlh)
										} catch (e) {
											dlh = unescape(dlh)
										};
										document.body.innerHTML = "<div id='main-frame-error'><p id='t1' style='margin: 0'>RU-BOARD++</p>" + (document.body.childElementCount == 1 ? "" : "<p class='lp00'>Стоп! Найдены ошибки.</p><div class='lp' id='error'>Ошибка - " + e + "<br>" + dlh + "</div><br><a class='tpc' href='javascript:location.reload()'>Перезагрузить страницу</a><hr>") + db + "</div>"
									} else {
										alert("Ошибка - \n" + e.message + "\n" + e.stack)
									}
								}
							}
						}, 0)
				}
			}
		}, 0)
	} catch (e) {
		alert("Синтаксическая ошибка в данных - \n" + e.message + "\n" + e.stack)
	}
})()
