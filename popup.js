(function() {
	"use strict";
	var l = localStorage,
		S = sessionStorage,
		roe = "runtime",
		trv = +l.tr,
		srv = +l.sr,
		srv2 = +l.sr2,
		Os = "http://forum.ru-board.com/";
	l.fst || (l.fst = 11);
	if (l.xr != "0") {
		var Tw = setInterval(function() {
			if (l.xr == "0" || l.xr == "start") {
				clearInterval(Tw);
				l.xr = 0;
				setTimeout(function() {
					location.reload()
				}, 200)
			}
		}, 500)
	};

	function fdt() {
		if (l.dt == "true") {
			if (!document.getElementById("lrd")) {
				var a = document.createElement("link");
				a.type = "text/css";
				a.href = chrome.runtime.getURL("ppd.css");
				a.rel = "stylesheet";
				a.id = "lrd";
				document.querySelector("head").appendChild(a)
			}
		} else {
			document.getElementById("lrd") && lrd.remove()
		}
	};
	fdt();
	window.onload = (function() {
		function g(e) {
			return document.getElementById(e)
		};
		l.cp || (l.cp = 0);
		if (!l.allp) {
			l.allp = "<hr>Для получения RSS каналов, необходимо перейти на страницу закладок.<br>Затем, после перехода по темам, RSS получит адреса страниц (с последним прочитанным постом), с которых он будет считывать информацию.<hr>"
		};
		l.allp = l.allp.replace(RegExp("&active=", "g"), "");
		for (var i = 0, ac = 0; i < l.length; i++) {
			var a = l.key(i);
			if (a.split("/")[2]) {
				if (!!a.match("&active=")) {
					var b = a.replace("&active=", "");
					l[b] = l[a];
					delete l[a]
				};
				l[a] != "0" && ac++
			}
		};
		l.nc = ac;

		function ns(a) {
			return +a > 0 ? +a : ""
		};

		function bt() {
			chrome.action.setBadgeBackgroundColor({
				color: +l.pm > 0 ? "#F00" : l.inc != "true" ? "#00AFAC" : "#999"
			});
			chrome.action.setBadgeText({
				text: ns(l.pm) + ns(l.cp) + l.cor
			})
		};

		function w1() {
			var up = (l.inc == "true") ? "inc" : "us",
				pi = "http://i.ru-board.com/avatars/" + (l.av || "private/" + l.ul) + ".gif";
			win1.innerHTML = "<img id='pul' src=" + (l.av != "0" ? pi : "") + "><img id='pus' src=" + up + ".png title='Пользователь'><a id='user' href='" + Os + "profile.cgi?action=show&member=" + l.ul + "' class='ni' title='Перейти на страницу профиля'>&nbsp;" + l.ul + "</a><br><div id='upd' title='Обновить'></div>&nbsp; &nbsp; <div id='read' title='Прочитано всё'></div>&nbsp; &nbsp; <img src='nm.png' title='Новых постов'><a id='open' href='#' class='ni' title='Открыть все новые'>&nbsp;" + l.cp + "</a>&nbsp; &nbsp; <img src='ft.png' title='Отслеживаемых тем'><a href='" + Os + "forum.cgi?forum=bm' class='ni' title='Перейти к закладкам\nОтслеживаемых тем: " + l.nc + "'><span id='alt'>" + l.nc + "/" + (+l.abt > -1 ? l.abt : "--") + "</span></a>&nbsp; &nbsp; <img src='pm.png' title='Личные сообщения'><a id='pm' href='" + Os + "messanger.cgi?action=inbox' title='Перейти к личным сообщениям' class='ni'>" + ((l.inc == "true") ? "*" : l.pm) + "</a>&nbsp; &nbsp; <div id='at' title='Активные темы'><a href='" + Os + "forum.cgi?forum=active'></a></div>&nbsp; &nbsp; <div id='wo' title='Кто в сети'></div>&nbsp; &nbsp; <div id='tune' title='Настройки'></div>";
			if (l.ul && l.ul != "" && up == "us") {
				pul.onload = function() {
					g("pus") && (g("pus").src = pi)
				}
			}
		};

		function fnD(a) {
			var b = l[a.querySelector("a").href.split("&start")[0]];
			/* в записи, обрезанной прежней версией, времени нет */
			return b && b.split("*")[2] ? new Date(b.split("*")[2].replace(/(.+\s)(\d{2})-(\d{2})-(\d+).*/, "$4-$3-$2 $1")) : 0
		};
		w1();
		bt();
		var a = document.createElement("style"),
			b = document.createTextNode("a,.b {font-size: " + l.fst + "px}");
		a.setAttribute("type", "text/css");
		a.setAttribute("id", "tcss");
		a.appendChild(b);
		document.head.appendChild(a);
		win2.innerHTML = l.allp;
		var c = [].slice.call(win2.querySelectorAll(".list2")).sort(function(a, b) {
			return fnD(a) < fnD(b) ? 1 : -1
		});
		win2.innerHTML = "";
		c.forEach(function(a) {
			win2.innerHTML += "<hr>";
			win2.appendChild(a)
		});
		if (l.WOT && l.WO) {
			var wo = win2.querySelector("a[href*='" + l.WO + "']");
			if (wo) {
				wo.setAttribute("wo", "");
				wo.title = "whosonline - " + new Date(+l.WOT).toLocaleString("ru-RU")
			}
		};
		win2.innerHTML += "<hr>";
		if (l.tune) {
			delete l.tune;
			setTimeout(function() {
				g("tune").click()
			}, 10)
		};

		function wow() {
			win.innerHTML = "<span id='back' class='but'>Назад</span>";
			win1.innerHTML = "<br><b>Кто в сети</b><br><span title='Проверить онлайн статус' id='bus' class='but'>Проверить</span>";
			win2.innerHTML = "<div class='save'><hr><input type='checkbox' id='ion' title='Проверять и оповещать о появлении в сети форумчан из списка'><span> <b>Оповещение о появлении в сети</b></span><br><br><input id='iau'/>&nbsp; <span title='Добавить форумчанина в список' id='au' class='but'>Добавить</span><br><select required id='ius'></select>&nbsp; <span title='Удалить форумчанина из списка' id='dus' class='but'>&nbsp; Удалить&nbsp; </span><hr><br><div id='list'></div></div>";
			ion.checked = (l.fon == "true") ? !0 : !1;
			if (l.us && l.us != "") {
				ius.innerHTML = "";
				var e = l.us.split(":");
				for (var i = 0; i < e.length; i++) {
					ius.innerHTML += "<option>" + e[i] + "</option>"
				}
			} else {
				list.innerHTML = "Список форумчан отсутствует!"
			};
			l.us || (g("bus").style.display = "none")
		};

		function ccs(a, b, c) {
			var d = {
				url: Os + "*",
				name: a,
				value: b
			};
			c != null && (d.expirationDate = c);
			chrome.cookies.set(d)
		};

		function gsc() {
			if (l.up && l.up != "нет данных" && l.up != "") {
				chrome.cookies.get({
					"url": Os + "*",
					"name": "apasswordcookie"
				}, function(c) {
					if (!c || c.value != l.up) {
						var a = Date.now() / 1E3 + 31536E4;
						l.login == "true" && (a = null, fce());
						ccs("amembernamecookie", l.ul, a);
						ccs("apasswordcookie", l.up, a)
					}
				})
			}
		};

		function fce() {
			chrome[roe].sendMessage({
				load: Date.now()
			})
		};

		function fus() {
			if (l.inc == "true") {
				list.innerHTML = "Включён режим инкогнито!"
			} else {
				gsc();
				list.innerHTML = "<img src='load.gif'></img>";
				setTimeout(function() {
					var xhr = new XMLHttpRequest();
					xhr.timeout = 30000;
					xhr.ontimeout = xhr.onerror = function() {
						list.innerHTML = "<br><p style='color: red'>Ошибка получения данных!</><hr>"
					};
					xhr.onreadystatechange = function() {
						if (this.readyState == 4) {
							if (this.status == 200) {
								var text = xhr.responseText;
								if (!RegExp(l.ul).test(text)) {
									list.innerHTML = "Ошибка получения онлайн статуса пользователей!"
								} else {
									list.innerHTML = "";
									var users = {};
									text.replace(/<a href="profile\.cgi\?action=show&member=.*?">(.*?)<\/a>(.*?)<\/tr>/g, function(a, b, c) {
										users[b.replace(/<.+?>/g, "")] || (users[b.replace(/<.+?>/g, "")] = c.replace(/(.{52})/, "$1 - ").replace(/(<a)/, "<br>$1"))
									});
									var e = l.us.split(":");
									if (users[l.ul]) {
										for (var i = 0; i < e.length; i++) {
											if (users[e[i]]) {
												list.innerHTML += e[i] + "<br><div class='hlu'>" + users[e[i]] + "</div><hr>"
											} else {
												list.innerHTML += e[i] + "<br><div class='hlu' style='color: red'>не в сети</div><hr>"
											}
										}
									}
								};
								xhr = null;
								if (l.login == "true") {
									fce()
								}
							}
						}
					};
					xhr.open("GET", Os + "whosonline.cgi", !0);
					xhr.send()
				}, 500)
			}
		};

		function fwlp(a) {
			chrome.tabs.onUpdated.addListener(function(id, st) {
				if (id == a.id) {
					chrome.scripting.executeScript({
						target: {
							tabId: a.id
						},
						func: function(u) {
							window.wlp = u
						},
						args: [(a.url || a.pendingUrl)]
					}).catch(function() {})
				}
			});
			chrome[roe].sendMessage({
				wpli: a.id,
				wplu: (a.url || a.pendingUrl)
			})
		};

		function falt() {
			gsc();
			setTimeout(function() {
				if (typeof alt != "undefined") {
					var xh = new XMLHttpRequest();
					xh.onerror = function(e) {};
					xh.onreadystatechange = function() {
						if (xh.readyState == 4 && xh.status == 200) {
							/* считаем по тексту: у созданного документа сработала бы защита расширения (сообщения Content Security Policy) */
							var h = (xh.responseText.replace(/<(script|style)\b[^]*?<\/\1\s*>|<!--[^]*?-->/gi, "").match(/<input\b[^>]*\sname\s*=\s*["']?del/gi) || []).length,
								at = 0,
								bt = 0;
							for (var i = l.length; i--;) {
								var k = l.key(i);
								if (k.split("/")[2] && l[k] != "0") {
									if (!k.match("&bm=")) {
										at++
									} else {
										bt++
									}
								}
							};
							l.nc = bt + at;
							l.abt = h;
							if (typeof alt != "undefined") {
								alt.textContent = (bt + at) + "/" + h;
								alt.title = "Перейти к закладкам\nОтслеживаемых тем не из закладок: " + at + "\nОтслеживаемых тем из закладок: " + bt + "\nОбщее количество тем в закладках: " + h
							};
							xh = null
						}
					};
					xh.open("GET", Os + "tools.cgi?action=bokmarks", !0);
					l.inc != "true" && xh.send()
				}
			}, 500)
		};
		falt();
		document.onclick = function() {
			var t = event.target;
			if (t.parentNode.className == "list2") {
				var cnp = t.parentNode.childNodes[2].childNodes[1].childNodes[0].innerText;
				if (!t.className && !cnp.match("ошибка")) {
					if (cnp != "+") {
						l.cp = +l.cp > 0 ? (+l.cp) - (+cnp) : 0
					} else {
						l.cor = ""
					};
					w1();
					l.allp = l.allp.replace(t.href, t.href + "' class='b");
					t.setAttribute("class", "b");
					bt()
				};
				chrome[roe].sendMessage({
					ons: 1
				})
			};
			if (t.id == "pm") {
				l.pm = 0;
				bt();
				t.innerText = 0;
				chrome.notifications.clear("/messanger.cgi?action=inbox")
			};
			if (t.id == "open" || t.id == "read") {
				l.cp = 0;
				chrome[roe].sendMessage({
					ons: 1
				});
				bt();
				var a = document.getElementsByName("a");
				for (var i = 0; i < a.length; i++) {
					a[i].setAttribute("class", "b");
					var b = l.allp.replace(">" + a[i].innerHTML, " class='b'>" + a[i].innerHTML);
					b = b.replace(/\w'\w/g, "&#39;");
					l.allp = b;
					if (t.id == "open") {
						delete l.WOT;
						chrome.tabs.create({
							url: a[i].href,
							active: l.ot && l.ot == "true" ? !0 : !1
						}, fwlp)
					} else {
						var e = l[a[i].href.split("&start")[0]].split(","),
							e1 = e[1].split("/"),
							mxp = (e[1].split("/").length > 1) ? +e1[1] - 1 : 20;
						if ((+e1[0]) + (+e[3]) > mxp) {
							l[a[i].href.split("&start")[0]] = (+e[0] + 20) + "," + ((mxp + 1) & 1) + "/" + (mxp + 1) + "," + e[2]
						}
					}
				};
				w1()
			};
			if (t.id == "read") {
				for (var i = 0; i < l.length; i++) {
					var a = l.key(i);
					if (a.split("/")[2]) {
						var b = l[a].split(",");
						if (b.length > 3) {
							var np = (+b[1].split("/")[0]) + (+b[3]);
							l[a] = b[0] + "," + np + "/" + (+b[1].split("/")[1]) + "," + b[2]
						} else if (b.length == 3 && b[2].match(/\*0\*/)) {
							l[a] = l[a].replace("*0*", "*1*")
						}
					}
				}
			};
			if (t.id != "open" && t.id != "read" && (t.id == "at" || t.href || t.parentNode.href)) {
				var a = t.href || t.firstChild.href || t.parentNode.href;
				if (a == t.parentNode && a == t.parentNode.href) {
					a = Os + t.parentNode.href.split("/")[3]
				};
				if (t.id == "alt") {
					for (var i = l.length; i--;) {
						var k = l.key(i);
						if (k.split("/")[2] && l[k] == "0") {
							delete l[k]
						}
					}
				};
				delete l.WOT;
				chrome.tabs.create({
					url: a,
					active: l.ot && l.ot == "true" ? !0 : !1
				}, fwlp);
				chrome.notifications.clear(a.split("com/")[1]);
				return !1
			};
			t.id == "back" && location.reload();
			if (t.id == "upd") {
				l.xr = 0;
				chrome[roe].sendMessage({
					ons: 1
				});
				win2.style.opacity = "0.7";
				l.upd = "true";
				S.upd = "true";
				var T3 = setInterval(function() {
					if (l.xr == "start") {
						clearInterval(T3);
						l.xr = 0;
						location.reload()
					}
				}, 500)
			};
			if (t.id == "savef" || t.id == "savefs" || t.id == "saveft") {
				/* savef — всё, savefs — только известные настройки (список ниже, новую добавлять туда), saveft — только темы */
				var a = "",
					big = "";
				for (var i = 0; i < l.length; i++) {
					var k = l.key(i),
						tp = !!k && k.indexOf("topic.cgi") > -1;
					if (!k || /^(his|bk\.topics|bk\.align|bk\.comma)$/.test(k)) continue;
					if (t.id == "saveft" && !tp) continue;
					if (t.id == "savefs" && (!l[k] || !/^(tu|tr|sr|sr2|son|son2|fst|dt|inc|na|cq|ot|nm|on|em|slow|pmb|prch|iprch|us|fon)$/.test(k))) continue;
					a += rbkv(k, l[k]);
					t.id != "saveft" && l[k].length > 1E5 && (big += "\n" + k + " — " + l[k].length)
				};
				var c = document.createElement("a");
				c.href = "data:Application/plain," + encodeURIComponent(a);
				c.setAttribute("download", "Ru-Board++RSS(" + (t.id == "savefs" ? "only settings" : t.id == "saveft" ? "only topics" : "settings") + ").txt");
				c.click();
				window.URL.revokeObjectURL(c.href);
				big && alert("Файл сохранён. Есть очень большие записи (имя — размер в символах):\n" + big)
			};
			if (t.id == "loadt") {
				if (tload.value != "") {
					var t = rbbk(tload.value);
					t.r.forEach(function(a) {
						l[a[0]] = a[1]
					});
					rbzp(l);
					alert(t.ok ? "Готово!" : "Загружено не всё: часть файла разобрать не удалось, взято то, что стоит до неё")
				}
			};
			t.id == "wo" && wow();
			if (t.id == "au") {
				var v = iau.value;
				if (v == "") {
					return !1
				};
				if (!l.us || l.us == "") {
					l.us = v
				} else {
					l.us = l.us + ":" + v
				};
				wow()
			};
			if (t.id == "dus") {
				if (ius.selectedIndex < 0) {
					return !1
				};
				var v = ius[ius.selectedIndex].value,
					e = l.us.split(":");
				l.us = "";
				for (var i = 0; i < e.length; i++) {
					if (e[i] != v) {
						if (l.us == "") {
							l.us = e[i]
						} else {
							l.us += ":" + e[i]
						}
					}
				};
				wow()
			};
			if (t.id == "tune") {
				win.innerHTML = "<span id='back' class='but'>Назад</span>";
				win1.innerHTML = "<span style='font-size:25px;font-weight:600'>Настройки RSS</span>";
				document.body.clientWidth < 800 && (win1.innerHTML += "<br><span id='tab' class='but'>Открыть во вкладке</span>");
				win2.innerHTML = "<div class='save'><br><hr><div class='inp'><input type='checkbox' id='inc' title='Проверка тем без авторизации'><span> Режим инкогнито</span><br><input type='checkbox' id='na' title='Сохраняет текущий список без изменений'><span> Не добавлять новые темы для слежения</span><br><input type='checkbox' id='ot' title='Открывать активную вкладку при нажатии на ссылку темы'><span> Открывать ссылки тем в активной вкладке</span><br><input type='checkbox' id='cq' title='Цитирование для вставки на форуме со ссылкой на ресурс'><span> Контекстное цитирование</span><br><input type='checkbox' id='nm' title='Дополнительно оповещать уведомлением'><span> Уведомление об ответах в темах</span><br><input type='checkbox' id='on' title='Выполнять переход из уведомлений в активную вкладку'><span> Открывать уведомления в активной вкладке</span><br><input type='checkbox' id='em' title='Показывать уведомления при ошибках соединения с сервером'><span> Уведомление об ошибках</span><br><input type='checkbox' id='slow' title='Для входа через VPN или прокси: перед «Ошибкой связи» два повтора проверки, ошибка снимается, когда страница форума открылась, значок не мигает от секундных пропаданий сети'><span> Нестабильная связь (VPN, прокси)</span><br><input type='checkbox' id='pmb' title='Бейджик приложения будет мигать после получения сообщений QMS'><span> Мигать бейджиком после получения ЛС</span><br><input type='checkbox' id='prch' title='Менять протокол запросов с https на http'><span> Замена протокола https: на http:</span><br><input type='checkbox' id='iprch' title='Менять протокол запросов смайликов с https на http'><span> Замена протокола смайликов https: на http:</span><br><input type='checkbox' id='dt' style='margin-bottom:-5px' title='Использовать тёмный стиль оформления'><span> Тёмный стиль</span><br><span style='padding-left:45px'>Размер шрифта в списке тем:<input type='number' min='10' max='20' id='fst' title='Размер шрифта'></span><br><input type='checkbox' id='tu' title='Включить проверку новых постов и личных сообщений'><span> Обновление по времени</span><br><span style='padding-left:45px'>Интервал обновления:<input type='range' min='1' id='tr' style='margin-bottom:8px'min='1' max='60' step='1' value='5'>&nbsp;&nbsp;<span id='vtr'>" + trv + "</span> мин.</span><br><input type='checkbox' id='son' title='Включить звуковые оповещения о появлении новых постов'><span> Звуковые оповещения о новых постах</span><br><span style='padding-left:45px'>Громкость:<input type='range' id='sr' style='margin-bottom:8px'min='1' max='100' step='1' value='50'>&nbsp;&nbsp;<span id='vsr'>" + srv + "</span> %</span><br><input type='checkbox' id='son2' title='Включить звуковое аварийное оповещение'><span> Звуковое аварийное оповещение</span><br><span style='padding-left:45px'>Громкость:<input type='range' id='sr2' style='margin-bottom:8px' title='min='1' max='100' step='1' value='50'>&nbsp;&nbsp;<span id='vsr2'>" + srv2 + "</span> %</span></div><hr><span style='margin-bottom:10px'>Сохранение в текстовый файл закладок и настроек RSS.</span><br><span title='Сохранить в файл всё: настройки и темы. В файле могут быть данные для входа' class='but' id='savef'>Сохранить</span> <span title='Сохранить в файл настройки, без тем и данных для входа' class='but' id='savefs'>Только настройки</span> <span title='Сохранить в файл список отслеживаемых тем' class='but' id='saveft'>Только темы</span><hr>Вставьте скопированный текст настроек из заранее сохранённого файла.<br><br><textarea id='tload' placeholder='текст настроек'></textarea><br><p>Или выберите файл</p><input type='file' id='files'><br><br><div id='datasave'><span class='red'>Дата выбранного сохранения: </span><span id='datafile'></span><br><br></div><br><span title='Применить текст из формы' class='but' id='loadt'>Применить</span></div>";
				g("files").onchange = function(evt) {
					var file = evt.target.files[0],
						t = new Date(file.lastModified),
						d = t.toLocaleDateString() + " - " + t.toTimeString().substr(0, 8);
					g("datafile").innerHTML = d;
					g("datasave").style.opacity = 1;
					if (file.size && file.type == "text/plain") {
						var reader = new FileReader();
						reader.onloadend = function(e) {
							tload.value = e.target.result
						};
						reader.readAsText(file)
					}
				};
				inc.checked = (l.inc == "true") ? !0 : !1;
				inc.onchange = function() {
					l.inc = inc.checked
				};
				na.checked = (l.na == "true") ? !0 : !1;
				na.onchange = function() {
					l.na = na.checked
				};
				cq.checked = (l.cq == "true") ? !0 : !1;
				cq.onchange = function() {
					l.cq = cq.checked;
					chrome[roe].sendMessage({
						cl: 1
					})
				};
				ot.checked = (l.ot == "true") ? !0 : !1;
				ot.onchange = function() {
					l.ot = ot.checked
				};
				nm.checked = (l.nm == "true") ? !0 : !1;
				nm.onchange = function() {
					l.nm = nm.checked
				};
				on.checked = (l.on == "true") ? !0 : !1;
				on.onchange = function() {
					l.on = on.checked
				};
				em.checked = (l.em == "true") ? !0 : !1;
				em.onchange = function() {
					l.em = em.checked
				};
				slow.checked = (l.slow == "true") ? !0 : !1;
				slow.onchange = function() {
					l.slow = slow.checked
				};
				prch.checked = (l.prch == "true") ? !0 : !1;
				prch.onchange = function() {
					l.prch = prch.checked
				};
				iprch.checked = (l.iprch == "true") ? !0 : !1;
				iprch.onchange = function() {
					l.iprch = iprch.checked
				};
				pmb.checked = (l.pmb == "true") ? !0 : !1;
				pmb.onchange = function() {
					l.pmb = pmb.checked
				};
				dt.checked = (l.dt == "true") ? !0 : !1;
				dt.onchange = function() {
					l.dt = dt.checked;
					fdt()
				};
				fst.value = l.fst;
				fst.onchange = function() {
					l.fst = fst.value
				};
				tu.checked = (l.tu == "true") ? !0 : !1;
				g("tr").value = +l.tr;
				g("tr").oninput = function() {
					g("vtr").innerHTML = tr.value;
					l.tr = g("tr").value
				};
				tu.onchange = function() {
					l.tu = tu.checked
				};
				son.checked = (l.son == "true") ? !0 : !1;
				g("sr").value = +l.sr;
				g("sr").oninput = function() {
					g("vsr").innerHTML = sr.value;
					l.sr = g("sr").value;
					if (wait == 0) {
						plays_snd("1", l.sr)
					}
				};
				son.onchange = function() {
					l.son = son.checked
				};
				son2.checked = (l.son2 == "true") ? !0 : !1;
				g("sr2").value = +l.sr2;
				g("sr2").oninput = function() {
					g("vsr2").innerHTML = sr2.value;
					l.sr2 = g("sr2").value;
					if (wait == 0) {
						plays_snd("2", l.sr2)
					}
				};
				son2.onchange = function() {
					l.son2 = son2.checked
				}
			};
			if (t.id == "del") {
				delete l[t.className];
				var t = t.offsetTop;
				win2.innerHTML += "<div title='отслеживание прекращено' class='delon' style='top: " + t + "px'>удалено</div>";
				del.style.display = "none"
			};
			if (t.id == "tab") {
				l.tune = !0;
				chrome.tabs.create({
					url: "popup.html",
					active: !0
				})
			};
			if (t.id == "ion") {
				if (l.us && l.us != "") {
					if (l.inc != "true") {
						!l.fon ? l.fon = !0 : delete l.fon
					} else {
						alert("Включён режим инкогнито!")
					}
				} else {
					alert("Список пуст!")
				}
			};
			t.id == "bus" && fus()
		};
		var T1 = setInterval(function() {
			if (l.tu == "true" && g("time")) {
				var m = Math.floor((+l.tru / 60) % 60),
					s = +l.tru % 60;
				s < 10 && (s = "0" + s);
				m < 10 && (m = "0" + m);
				if (+l.tru > 30) {
					g("time").style.color = "#24c724"
				} else {
					if (+l.tru < 16) {
						g("time").style.color = "#e30";
						l.xr = 0;
						setTimeout(function() {
							win2.style.opacity = "0.7";
						}, 1E3);
						var T2 = setInterval(function() {
							if (l.xr == "start") {
								clearInterval(T2);
								l.xr = 0;
								location.reload()
							}
						}, 500)
					} else {
						g("time").style.color = "#e80"
					}
				};
				g("time").innerHTML = m + ":" + s
			}
		}, 1E3);
		var wait = 0;

		function plays_snd(a, b) {
			wait = 1;
			var snd = new Audio();
			snd.src = a + ".ogg";
			snd.preload = "auto";
			snd.volume = (+b / 100);
			if (l.son == "true") {
				snd.play()
			};
			snd.addEventListener("ended", function() {
				wait = 0
			})
		};
		var w = document.body.offsetWidth,
			e = (document.getElementsByClassName("e").length > 1) ? 60 : 25;
		w > 800 || (document.body.style.width = w + e + "px");

		function Mouseover(e) {
			var ur = e.target.firstChild,
				x = e.pageX,
				y = e.target.offsetTop;
			if (e.target.className == "list2" && l[ur.href.split("&start")[0]]) {
				del.innerHTML = "✖";
				del.style.display = "block";
				del.style.top = y;
				del.style.right = 1;
				del.setAttribute("class", ur.href.split("&start")[0])
			};
			if (e.target.id == "win1") {
				del.style.display = "none"
			}
		};
		document.addEventListener("mouseover", Mouseover, !1)
	})
})();
