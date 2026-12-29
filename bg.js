(function() {
	"use strict";
	var l = localStorage,
		s = sessionStorage,
		cp = 0,
		roe = "runtime",
		Os = "http://forum.ru-board.com/";
	/* чужие копии: в наш фон могли попасть при загрузке старой копии или файла */
	["backup", "back", "tback"].forEach(function(k) {
		l.removeItem(k)
	});
	C.action.setBadgeBackgroundColor({
		color: "#00AFAC"
	});
	l.xr = 0;
	l.xrp = 1;
	l.nc || (l.nc = 0);
	l.ul || (l.ul = "***");
	l.pm || (l.pm = 0);
	l.tu || (l.tu = "true");
	l.tr || (l.tr = 10);
	l.sr || (l.sr = 20);
	l.sr2 || (l.sr2 = 20);
	l.cor || (l.cor = "");
	l.cbm || (l.cbm = "");

	function bkst() {
		if (l["bk.topics"]) {
			return 1
		};
		var o = {},
			n = 0;
		for (var i = 0; i < l.length; i++) {
			var k = l.key(i);
			if (k && k.indexOf("topic.cgi") > -1) {
				o[k] = l[k];
				n++
			}
		};
		if (!n) {
			return 1
		};
		try {
			l["bk.topics"] = JSON.stringify({
				d: new Date().toISOString(),
				v: "1.6.18",
				r: o
			});
			return 1
		} catch (e) {
			return 0
		}
	};

	function fixst() {
		for (var i = l.length - 1; i >= 0; i--) {
			var k = l.key(i);
			if (!k || k.indexOf("topic.cgi") < 0) {
				continue
			};
			var v = l[k];
			if (typeof v != "string") {
				continue
			};
			var nk = k.replace(/&bm=1(?=&|$)/, "");
			if (nk != k) {
				var o = l[nk];
				if (!o || (+String(o).split(",")[0] || 0) < (+String(v).split(",")[0] || 0)) {
					l[nk] = v
				};
				l.removeItem(k);
				k = nk;
				v = l[k]
			};
			if (v && /\/(undefined|NaN)(,|$)/.test(v)) {
				l[k] = v.replace(/\/(undefined|NaN)(,|$)/, "/21$2")
			}
		}
	};
	try {
		bkst() && fixst()
	} catch (e) {};

	/* Разовая починка (1.6.25): записи тем с невыровненным start ("951,9/21,…") — выровнять на
	   начало страницы (шаг 20), номер поста пересчитать. Копия — "bk.align", отметка — "fix.align". */
	function fixal() {
		var o = {},
			n = 0;
		for (var i = 0; i < l.length; i++) {
			var k = l.key(i),
				v = k && k.indexOf("topic.cgi") > -1 ? String(l[k]).split(",") : [];
			if (v.length > 1 && /^\d+$/.test(v[0]) && +v[0] % 20 && /^\d+\/\d+$/.test(v[1])) {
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
				var v = o[k].split(","),
					b = v[1].split("/"),
					sh = +v[0] % 20,
					p = +v[0] - sh,
					q = +b[0] + sh;
				if (q > +b[1]) {
					p += 20;
					q -= 20
				};
				v[0] = p;
				v[1] = q + "/" + b[1];
				l[k] = v.join(",")
			}
		};
		l["fix.align"] = "1"
	};
	try {
		l["fix.align"] || fixal()
	} catch (e) {};
	/* запятые и звёздочки в названиях, записанные прежними версиями как есть */
	try {
		rbzp(l)
	} catch (e) {};
	C.onMsg(function(r, sn, sR) {
		r.ch && (r.ch = r.ch.replace(/&active=.*?&/, "&").replace(/&bm=1(?=&|$)/, ""));
		/* со страницы одного поста (lim) уже существующую запись не меняем — только создаём новую */
		var ex = r.ch && l[r.ch] && l[r.ch] != "0";
		(r.add && !l[r.ch] || (l.na != "true" && r.bm && !l[r.ch])) && (l[r.ch] = "0");
		if (r.ch && l[r.ch] && !(r.lim && ex)) {
			if ((l.na == "true" && l[r.ch]) || (l.na != "true") || r.add) {
				var mx = (l[r.ch].split(",").length > 1) ? l[r.ch].split(",")[1].split("/")[1] : 20,
					rpg = +r.pg;
				if (!(+r.mp > 0)) {
					r.mp = (+mx > 0) ? +mx : 21
				};
				if (r.lp > r.mp || mx > r.mp) {
					r.mp = 21
				};
				if (r.lp == r.mp) {
					r.pg = +r.pg + 20;
					r.lp = (r.mp == 20) ? 0 : 1
				};
				if (r.upd) {
					/* внутри той же страницы отметка назад не двигается */
					var sv = l[r.ch].split(","),
						slp = sv.length > 1 ? +sv[1].split("/")[0] || 0 : 0;
					if (rpg >= +sv[0] && !(+r.pg == +sv[0] && +r.lp < slp)) {
						/* mk — кнопка «Темы прочитаны»: время взято из списка тем, время правки последнего поста ещё неизвестно.
						   Вместо 1 пишется 2, первая удачная проверка темы (xr) запомнит его без «+» и вернёт 1 */
						l[r.ch] = r.pg + "," + r.lp + "/" + r.mp + "," + rbzt(r.tl) + (r.mk ? "*2*" : "*1*") + r.dp
					}
				} else {
					l[r.ch] = r.pg + "," + r.lp + "/" + r.mp + "," + rbzt(r.tl) + "*1*" + r.dp
				}
			}
		};
		if (r.bm0) {
			delete l[r.bm0];
			l.upd = "true"
		};
		r.ul && (l.ul = r.ul);
		r.up && r.up != "" && r.up != "нет данных" && (l.up = r.up);
		r.ll && (l.login = r.ll);
		r.ons && (s.ons = l.cp);
		r.av && (l.av = r.av);
		r.load && (s.load = r.load);
		r.cl && location.reload();
		if (r.wpli) {
			fwpl(r.wpli, r.wplu)
		};
		if (r.back) {
			var a = "";
			for (var i = 0; i < l.length; i++) {
				if (!!l.key(i) && !RBSK.test(l.key(i))) {
					a += rbkv(l.key(i), l[l.key(i)])
				}
			};
			sR({
				okback: a
			})
		};
		if (r.needback && l.slow == "true" && /Ошибка связи/.test(l.pm) && !(+l.xr > 0 || +l.xrp > 0) && Date.now() - okt > 6E4) {
			/* Нестабильная связь: страница форума открылась — значит, связь есть; перепроверяем личные сообщения */
			okt = Date.now();
			xrp()
		};
		if (r.needback) {
			if (!l.up && l.ul == "***") {
				sR({
					comback: 1
				})
			} else {
				sR({
					comback: 0
				})
			}
		};
		if (r.okcomback) {
			rbbk(r.okcomback).r.forEach(function(a) {
				l[a[0]] = a[1]
			});
			rbzp(l)
		};
		if (r.pls) {
			plays_mess(r.pls, l.sr)
		};
		if (r.cbm) {
			l.cbm = r.cbm
		}
	});

	function fbAI(a) {
		C.action.setIcon({
			path: "fav32" + a + ".png"
		})
	};

	function fbAT(a) {
		C.action.setTitle({
			title: "Ru-Board++ " + C.version + a
		})
	};

	function tc() {
		var cd = (+l.tr * 60),
			ton = 5,
			ltr = l.tr;
		var T0 = setInterval(function() {
			if (l.tr != ltr) {
				ltr = l.tr;
				cd = +l.tr * 60
			};
			if (l.slow == "true") {
				/* Нестабильная связь: значок краснеет, только если сети нет 5 секунд подряд, и перерисовывается лишь при смене состояния */
				off = navigator.onLine ? 0 : off + 1;
				var st = off >= 5 ? "e" : "";
				if (st !== ico) {
					ico = st;
					fbAI(st);
					fbAT(st ? "\nНет сетевого соединения" : "")
				}
			} else if (navigator.onLine) {
				ico = null;
				fbAI("");
				fbAT("")
			} else {
				ico = null;
				fbAI("e");
				fbAT("\nНет сетевого соединения")
			};
			if (cd == 0 || l.upd == "true") {
				l.upd = "false";
				l.xrp = 1;
				l.xr = 0;
				cd = (+l.tr * 60);
				cc()
			};
			l.tu == "true" && cd != 0 ? (cd--, l.tru = cd) : cd = +l.tr * 60;
			if (l.fon) {
				if (ton > 0) {
					ton--
				} else {
					ton = 30;
					wap();
					setTimeout(fon, 500)
				}
			};
			if (Date.now() > (+s.load + 3E4)) {
				delete s.load;
				dap()
			};
			if (Date.now() > (+l.WOT + 15E5)) {
				delete l.WOT
			}
		}, 1E3)
	};

	function dap() {
		C.cookies.remove({
			url: Os + "*",
			name: "apasswordcookie"
		}, function() {
			C.cookies.set({
				url: Os + "*",
				name: "apasswordcookie",
				value: "нет данных"
			})
		})
	};

	function ccs(a, b, c) {
		var d = {
			url: Os + "*",
			name: a,
			value: b
		};
		c != null && (d.expirationDate = c);
		C.cookies.set(d)
	};

	function wap() {
		var a = Date.now() / 1E3 + 31536E4;
		l.login == "true" && (a = null, s.load = Date.now());
		ccs("amembernamecookie", l.ul, a);
		ccs("apasswordcookie", l.up, a)
	};

	function notic(a, b, c, d) {
		C.notifications.create(a, {
			type: "basic",
			title: b,
			message: c,
			contextMessage: a == 0 ? "" : "* Для перехода нажать на сообщение *",
			iconUrl: d || "fav.png"
		}, function(id) {
			setTimeout(function() {
				C.notifications.clear(id)
			}, 3E4)
		})
	};
	var tms = [],
		cyc = 0,
		LEG = "[1] — страница, на которой вы были.\n(20/21) — на этой странице было 20 постов, размер страницы 21.\nПоследнее число — сколько постов появилось после вашего посещения.\nПрокрутка не учитывается: запоминается страница, а не место на ней.";

	function cc() {
		cyc++;
		while (tms.length) {
			clearTimeout(tms.pop())
		};
		l.cor = "";
		l.allp = "";
		l.cp = 0;
		cp = 0;
		C.action.setBadgeText({
			text: ""
		});
		bc();
		if (l.up && l.up != "нет данных" && l.up != "" && l.inc != "true") {
			wap();
			setTimeout(sp, 500)
		} else {
			if (l.inc == "true") {
				s.load = Date.now()
			};
			sp()
		}
	};

	/* Текст куска разметки: без тегов, знаки из кодов восстановлены */
	function ftxt(a) {
		var n = {
			amp: "&",
			lt: "<",
			gt: ">",
			quot: '"',
			apos: "'",
			nbsp: String.fromCharCode(160)
		};
		return a.replace(/<[^>]*>/g, "").replace(/&(?:#(\d+)|#x([\da-f]+)|(amp|lt|gt|quot|apos|nbsp));/gi, function(m, d, h, k) {
			var c = d ? +d : parseInt(h, 16);
			return k ? n[k.toLowerCase()] : c > 0 && c < 0x110000 ? String.fromCodePoint(c) : m
		})
	};

	/* Содержимое элемента: tg — тег, i — место сразу после открывающего тега. Ответ [разметка, место после закрывающего] или null */
	function fel(t, tg, i) {
		var r = RegExp("<(/?)" + tg + "\\b[^>]*>", "gi"),
			n = 1,
			m;
		r.lastIndex = i;
		while (m = r.exec(t)) {
			n += m[1] ? -1 : 1;
			if (!n) return [t.slice(i, m.index), r.lastIndex]
		};
		return null
	};

	/* Первая тема «Закладок»: [время, кто писал последним] или null. Берётся из текста: у созданного документа
	   сработала бы защита расширения (сообщения Content Security Policy об onclick и onload) */
	function fbm1(t) {
		t = t.replace(/\r\n?/g, "\n").replace(/<(script|style)\b[^]*?<\/\1\s*>|<!--[^]*?-->/gi, "");
		var m = /<(?:(div)\b[^>]*\sid\s*=\s*["']?lst0|(span)\b[^>]*\sid\s*=\s*["']?upd0)(?=["'\s>])[^>]*>/i.exec(t),
			a = m && fel(t, m[1] || m[2], m.index + m[0].length);
		if (!a) return null;
		t = t.slice(a[1]);
		m = /^[^<]*<([a-z][a-z\d]*)\b[^>]*>/i.exec(t);
		var b = m && fel(t, m[1], m[0].length);
		return [ftxt(a[0]), b ? ftxt(b[0]) : ""]
	};

	function fcbm() {
		var xh = new XMLHttpRequest();
		xh.overrideMimeType("text/html; charset=windows-1251");
		xh.timeout = 30000;
		xh.ontimeout = xh.onerror = function() {
			l.em == "true" && notic("1e5", "Проблемы!", "Страница закладок не проверена!", "favE.png")
		};
		xh.onreadystatechange = function() {
			if (xh.readyState == 4 && xh.status == 200) {
				var h = fbm1(xh.responseText);
				if (h && h[0] != l.cbm) {
					l.cbm = h[0];
					if (h[1] && h[1] != l.ul && l.nm == "true") {
						notic("forum.cgi?forum=bm", "Новые сообщения!", "На странице закладок появилось новое сообщение: " + l.cbm)
					}
				};
				xh = null
			}
		};
		xh.open("GET", Os + "forum.cgi?forum=bm", !0);
		l.inc != "true" && xh.send()
	};

	function sp() {
		var qn = 0;
		fcbm();
		for (var i = 0; i < l.length; i++) {
			var a = l.key(i).split('/')[2],
				b = l[l.key(i)].split(",");
			if (a && b.length > 1) {
				l.xr = +l.xr + 1;
				(function(k, v, d) {
					tms.push(setTimeout(function() {
						xr(k, v)
					}, d))
				})(l.key(i), b, qn++ * 2500)
			}
		};
		if (l.inc != "true") {
			l.WO = window.WO;
			l.WOT = window.WOT;
			xrp()
		} else {
			setTimeout(function() {
				l.xrp = 0
			}, 500)
		}
	};

	function xrp(n) {
		n = +n || 0;
		var xhr = new XMLHttpRequest();
		xhr.onloadend = function(e) {
			setTimeout(function() {
				l.xrp = 0
			}, 500)
		};
		xhr.timeout = 30000;
		xhr.ontimeout = xhr.onerror = function(e) {
			/* Нестабильная связь: прежде чем ставить ошибку, два повтора через 15 и 30 с */
			if (l.slow == "true" && n < 2) {
				setTimeout(function() {
					xrp(n + 1)
				}, 15E3 * (n + 1));
				return
			};
			l.pm = "<span class='e' title='Ошибка связи'>*</span>";
			l.slow == "true" && rbadge();
			l.son2 == "true" && plays_mess("2", l.sr2);
			l.em == "true" && notic("0", "Проблемы!", "Почта не проверена!", "favE.png");
			setTimeout(function() {
				fbAI("e")
			}, 1500)
		};
		xhr.onreadystatechange = function() {
			if (xhr.readyState == 4) {
				if (xhr.status == 200) {
					var tr = xhr.responseText,
						t = tr.match(/e>(.*?)::/);
					if (!t || t[1].match("Ошибка")) {
						l.son2 == "true" && plays_mess("2", l.sr2);
						setTimeout(function() {
							fbAI("e")
						}, 1500);
						l.pm = "<span class='e' title='Ошибка авторизации'>*</span>";
						l.em == "true" && notic("00", "Проблемы!", "Ошибка авторизации!", "favE.png")
					} else {
						var pm = tr.match(/\<b\>Нет\<\/b\>/gi);
						if (pm && pm.length > 0) {
							l.pm = pm.length;
							notic("/messanger.cgi?action=inbox", "Личные сообщения!", "Есть личные сообщения.\nКоличество: " + pm.length, "npm.png")
						} else {
							l.pm = "0"
						}
					};
					l.slow == "true" && (fbAI(""), ico = "", rbadge());
					xhr = null
				}
			}
		};
		xhr.open("GET", Os + "messanger.cgi?action=inbox", !0);
		xhr.send()
	};

	function xr(a, b) {
		var mc = cyc,
			h = a + "&start=" + b[0],
			err = "<hr><div class='list2'><a class='b' href='" + h + "' title='Ошибка получения данных'>" + b[2].split("*")[0] + "</a><b></b><span class='num'> - <b><span class='e'>ошибка</span></b></span></div>",
			xhr = new XMLHttpRequest();
		xhr.onloadend = function() {
			if (mc != cyc) return;
			setTimeout(function() {
				l.xr = (+l.xr) - 1
			}, 300)
		};
		xhr.timeout = 30000;

		function rtr() {
			if (mc != cyc) return;
			b.rt = (b.rt || 0) + 1;
			if (b.rt < 3) {
				l.xr = +l.xr + 1;
				tms.push(setTimeout(function() {
					xr(a, b)
				}, b.rt * 15000))
			} else {
				l.allp += err
			}
		};
		xhr.ontimeout = xhr.onerror = function(e) {
			rtr()
		};
		xhr.onreadystatechange = function() {
			if (xhr.readyState == 4) {
				if (mc != cyc) {
					xhr = null;
					return
				};
				if (xhr.status == 200) {
					var tr = xhr.responseText,
						d = tr.match(/Написать ответ в эту тему/gi),
						p = tr.match(/class=post/gi),
						tp = tr.match(/class="tb.*?Всего записей:/gi),
						nm = 0,
						t = tr.match(/e>(.*?)::/);
					if (!t || t[1].match("Ошибка")) {
						l.allp += err
					} else {
						t = t[1];
						var tt = t.replace(/&#0124;/g, "|").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
							u = tr.match(/javascript:pasteN\(.*?\)/gi),
							mp = u ? u[u.length - 1].split("'")[1] == l.ul : !1,
							np = 0,
							b1 = b[1].split("/"),
							mxp = (b1.length > 1) ? +b1[1] - 1 : 20,
							dp = p ? tr.split(p[p.length - 1])[p.length].split("title=\"Нажать сюда\">")[1].match(/(.+?)\</)[1] : "",
							bn = b[2].split("*"),
							mk = bn[1] == "2"; /* отметка кнопкой, это первая проверка */
						if (!d) {
							l.removeItem(a);
							notic("000", "Тема закрыта!", t, "favA.png");
							t = "<a class='e' title='Тема закрыта, удалено из слежения' href='" + h + "'>" + t + "</a>";
							l.allp += "<hr><div class='list2'>" + t + "<b></b><span class='num'> - <b><span class='e'>закрыто</span></b></span></div>"
						} else {
							if (p) {
								np = (p.length - +b1[0])
							};
							if (!mp && (np > 0 || (+b1[0]) + np > mxp)) {
								l[a] = b[0] + "," + b[1] + "," + bn[0] + "*" + (mk ? 1 : bn[1]) + "*" + dp + "," + np;
								if ((+b1[0]) + (+b[3]) > mxp || (+b1[0]) + np > mxp) {
									t = "<a name='a' class='c' href='" + h + "' title='Страница заполнена — следующие ответы уйдут на новую страницу\n\n" + LEG + "'>" + t + "</a>"
								} else {
									t = "<a name='a' href='" + h + "'>" + t + "</a>"
								};
								if (l.nm == "true") {
									for (var i = +b1[0], us = [], cmp = 0; i < u.length; i++) {
										if (u[i].split("'")[1] != l.ul) {
											us.push(" " + u[i].split("'")[1])
										} else {
											cmp++
										}
									};
									np = np - cmp;
									notic(h.split("/")[3], "Сообщение в теме!", tt + "\nНовых сообщений: " + np + "\nОтветили:" + us);
									for (var i = +b1[0]; i < tp.length; i++) {
										if (!tp[i].match("pasteN.'" + l.ul) && tp[i].match(l.ul)) {
											nm++
										}
									};
									nm > 0 && notic("0E3", "Упоминание вашего ника!", "В теме:\n" + tt + "\nКоличество: " + nm, "nq.png")
								};
								cp = cp + np;
								l.cp = cp;
								np = "<span class='p'>" + np + "</span>"
							} else {
								if (+b[0] > 19 && +b1[1] - +b1[0] == 20) {
									h = a + "&start=" + (+b[0] - 20)
								};
								if (!mp && p) {
									var cor = tr.split(p[p.length - 1])[p.length].split("b> | Исправлено: <a")[1]
								};
								var pn = (mxp == 20) ? 1 : 0;
								if (mk) {
									/* время правки запомнить без «+»; тему успели открыть, пока шла проверка, — не трогать */
									l[a] == b.join(",") && (l[a] = b[0] + "," + b[1] + "," + bn[0] + "*1*" + (cor && p.length > pn ? cor.match(/\>\s(.+?)\s\</)[1] : bn[2]));
									t = "<a class='b' href='" + h + "'>" + t + "</a>"
								} else if (cor && p.length > pn) {
									var dc = cor.match(/\>\s(.+?)\s\</)[1],
										dcv = b[2].split("*");
									if (!dcv[1] || dcv[1] == "0" || dcv[2] != dc) {
										l[a] = b[0] + "," + b[1] + "," + rbzt(tt) + "*" + "0" + "*" + dc;
										t = "<a name='a' href='" + h + "'>" + t + "</a>";
										np = "<span class='p'>+</span>";
										l.cor = "+"
									} else {
										t = "<a class='b' href='" + h + "'>" + t + "</a>"
									}
								} else {
									t = "<a class='b' href='" + h + "'>" + t + "</a>"
								}
							};
							mp && np > 0 && np--;
							l.allp += "<hr><div class='list2' title='" + LEG + "'>" + t + " - (" + b1[0] + "/" + (mxp + 1) + ")<span class='num'> - <b>" + np + "</b></span></div>"
						}
					};
					xhr = null
				} else if (xhr.status) {
					rtr()
				}
			}
		};
		xhr.open("GET", h, !0);
		xhr.send();
		if (l.inc != "true") {
			window.WO = a;
			window.WOT = Date.now()
		}
	};

	function fwpl(a, b) {
		C.watchTab(a, b)
	};
	C.notifications.onClicked.addListener(function(u) {
		C.notifications.clear(u);
		if (u != 0) {
			u = Os + u;
			var a = l[u.split("&start")[0]];
			if (a) {
				if (a.split(",").length == 4) {
					l.cp = +l.cp - +a.split(",")[3];
					l.allp = l.allp.replace(u, u + "' class='b")
				}
			} else {
				if (u.match(/.*inbox/)) {
					l.pm = 0
				}
			};
			C.tabs.create({
				url: u,
				active: l.on && l.on == "true" ? !0 : !1
			}, function(a) {
				fwpl(a.id, (a.url || a.pendingUrl))
			});
			l.cp < 0 && (l.cp = 0);
			C.action.setBadgeText({
				text: ns(l.pm) + ns(l.cp) + l.cor
			})
		}
	});

	function fon() {
		var xhr = new XMLHttpRequest();
		xhr.timeout = 30000;
		xhr.ontimeout = xhr.onerror = function() {
			l.em == "true" && notic("2e5", "Проблемы!", "Невозможно получить данные, кто онлайн!", "favE.png")
		};
		xhr.onreadystatechange = function() {
			if (xhr.readyState == 4) {
				if (xhr.status == 200) {
					var text = xhr.responseText;
					if (!!RegExp(l.ul).test(text)) {
						var users = {};
						text.replace(/<a href="profile\.cgi\?action=show&member=.*?">(.*?)<\/a>(.*?)<\/tr>/g, function(a, b, c) {
							users[b.replace(/<.+?>/g, "")] || (users[b.replace(/<.+?>/g, "")] = c.replace(/(.{52})/, "$1 - ").replace(/(<a)/, "<br>$1"))
						});
						var e = l.us.split(":");
						if (users[l.ul]) {
							for (var i = 0; i < e.length; i++) {
								if (users[e[i]]) {
									if (!s[e[i]]) {
										var a = users[e[i]].replace(/<.*?>/g, "").replace(/&#0124;/g, "|").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
											h = users[e[i]].match(/href="(.*?)"/) ? users[e[i]].match(/href="(.*?)"/)[1] : "N/A";
										s[e[i]] = "true";
										plays_mess("3", l.sr);
										notic(h, e[i] + " в сети", a.split(" - ")[0] + "\n" + a.split(" - ")[1])
									}
								} else if (s[e[i]]) {
									delete s[e[i]]
								}
							}
						}
					};
					xhr = null;
					if (l.login == "true") {
						s.load = Date.now()
					} else if (l.inc == "true") {
						if (l.up && l.up != "нет данных" && l.up != "") {
							wap()
						}
					}
				}
			}
		};
		xhr.open("GET", Os + "whosonline.cgi", !0);
		xhr.send()
	};

	function fpmb() {
		if (l.pmb == "true" && +l.pm > 0) {
			C.action.setBadgeBackgroundColor({
				color: "#00AFAC"
			});
			setTimeout(function() {
				C.action.setBadgeBackgroundColor({
					color: "#F00"
				});
				setTimeout(function() {
					fpmb()
				}, 200)
			}, 200)
		}
	};

	var okt = 0,
		off = 0,
		ico = null;

	function rbadge() {
		C.action.setBadgeBackgroundColor({
			color: +l.pm > 0 ? "#F00" : l.inc != "true" ? "#00AFAC" : "#999"
		});
		C.action.setBadgeText({
			text: ns(l.pm) + ns(l.cp) + l.cor
		})
	};

	function ns(a) {
		return +a > 0 ? +a : ""
	};

	function bc() {
		fbAI("a");
		setTimeout(function() {
			fbAI("");
			if (+l.xr > 0 || +l.xrp > 0) {
				setTimeout(function() {
					bc()
				}, 200)
			} else {
				if (l.allp == "") {
					delete l["allp"]
				} else {
					l.allp += "<hr>"
				};
				if ((!s.ons || +s.ons < cp || +l.pm > 0 || l.cor) && l.son == "true" && (cp > 0 || +l.pm > 0 || l.cor)) {
					plays_mess("1", l.sr)
				};
				if (l.allp && l.allp.match("ошибка")) {
					l.em == "true" && notic("0E4", "Проблемы!", "Ошибка получения данных!", "favE.png")
				};
				s.ons = cp;
				C.action.setBadgeBackgroundColor({
					color: +l.pm > 0 ? "#F00" : l.inc != "true" ? "#00AFAC" : "#999"
				});
				C.action.setBadgeText({
					text: ns(l.pm) + ns(l.cp) + l.cor
				});
				if (l.login == "true") {
					s.load = Date.now()
				} else if (l.inc == "true") {
					if (l.up && l.up != "нет данных" && l.up != "") {
						wap()
					}
				};
				l.xr = "start";
				fpmb()
			}
		}, 200)
	};

	function plays_mess(a, b) {
		var snd = new Audio();
		snd.src = a + ".ogg";
		snd.preload = "auto";
		snd.volume = (+b / 100);
		snd.play()
	};
	if (!l.up && l.ul == "***") {
		C.tabs.create({
			url: Os + "forum.cgi?forum=bm",
			active: !0
		})
	};
	if (l.tu == "true") {
		cc()
	};
	tc();
	C.menus(l.cq == "true")
})();
