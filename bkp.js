/* Копия данных фона — строка «ключ*значение**ключ*значение**». Разбор общий для фона, окна расширения и страницы.
   Служебные записи в копию не входят и из неё не берутся: backup и back — сами копии, и копия внутри копии растёт
   с каждой страницей; остальное — отметки и запасные записи, у каждого хранилища они свои. */
var RBSK = /^(backup|back|tback|bk\.topics|bk\.align|bk\.comma|fix\.align|his)$/;

/* t — строка копии. Ответ: r — пары [ключ, значение] без служебных, t — та же строка без них,
   ok — false, если конец вложенной копии не найден: тогда всё после её начала отброшено. */
function rbbk(t) {
	var o = {
		r: [],
		t: "",
		ok: !0
	};

	/* конец записи JSON, начатой в i; скобки внутри строк не считаются; нет конца — -1 */
	function js(i) {
		for (var n = 0, q = !1; i < t.length; i++) {
			var c = t[i];
			if (q) {
				c == "\\" ? i++ : c == '"' && (q = !1)
			} else if (c == '"') {
				q = !0
			} else if (c == "{") {
				n++
			} else if (c == "}" && --n == 0) {
				return i + 1
			}
		};
		return -1
	};

	/* Файлы прежних версий: «**» из названия темы стоит внутри значения. v — начало значения, e — первые «**» после него.
	   Ответ — настоящий конец; если однозначно не найти, прежнее e */
	function ext(k, v, e) {
		if (k == "allp") {
			var a = t.indexOf("<hr>**", v);
			return a < 0 ? e : a + 4
		};
		if (k.indexOf("topic.cgi") < 0 || !/^\d+,\d+\/\d+,/.test(t.slice(v, e)) || rbzr(t.slice(v, e))) return e;
		for (var p = e; p < t.length;) {
			var q = t.indexOf("**", p + 2);
			q < 0 && (q = t.length);
			var g = t.slice(p + 2, q);
			/* началась запись другой темы */
			if (/^https?:[^*]*topic\.cgi[^*]*\*/.test(g)) return e;
			if (rbzr(t.slice(v, q)) || /^\d\d:\d\d.\d\d-\d\d-\d{4}(,-?\d+)?$/.test(g)) return q;
			/* звёздочка внутри куска — это может быть другая запись «ключ*значение» */
			if (g.indexOf("*") > -1) return e;
			p = q
		};
		return e
	};

	/* записи с места i; inn — внутри вложенной back: она кончается пустой записью. Ответ — где остановились, -1 — конец не найден */
	function rd(i, inn) {
		while (i < t.length) {
			var e = t.indexOf("**", i);
			if (e == i) {
				if (inn) return i;
				i += 2;
				continue
			};
			e < 0 && (e = t.length);
			var p = t.slice(i, e),
				k = p.split("*")[0],
				v = i + k.length + 1;
			if (RBSK.test(k)) {
				if (t[v] == "{") {
					e = js(v)
				} else if (k == "back" && p.indexOf("*", k.length + 1) > 0) {
					e = rd(v, 1)
				};
				if (e < 0 || e < t.length && t.substr(e, 2) != "**") return -1
			} else if (!inn && k) {
				e = ext(k, v, e);
				p = t.slice(i, e);
				o.r.push([k, p.replace(/^\*/, "").replace(k, "").replace(/^\*/, "")]);
				o.t += p + "**"
			};
			i = e + 2
		};
		return inn ? -1 : i
	};
	o.ok = rd(0) >= 0;
	return o
};

/* Название темы для записи: запятая и звёздочка разделяют в ней поля, поэтому хранятся кодами. Все места записи берут название отсюда. */
function rbzt(t) {
	return t.replace(/,/g, "&#44;").replace(/\*/g, "&#42;")
};

/* Запись темы целиком — «начало,пост/размер,название*флаг*время[,новых]»: [всё до названия, название, остальное] или null */
function rbzr(v) {
	return /^(\d+,\d+\/\d+,)([^]*)(\*[012]\*\d\d:\d\d.\d\d-\d\d-\d{4}(?:,-?\d+)?)$/.exec(v)
};

/* Одна запись копии: «ключ*значение**». В готовом списке окна (allp) две звёздочки из названия темы заменяются кодами, на вид это не влияет */
function rbkv(k, v) {
	return k + "*" + ((k == "allp" ? v.replace(/\*\*/g, "&#42;&#42;") : v) || " ") + "**"
};

/* Прежние версии писали запятую (после «+») и звёздочку (всегда) как есть. Чинятся только записи, где название видно целиком.
   Обрезанные и с NaN остаются как были. Исходные записи — в "bk.comma" (l — localStorage расширения);
   не удалось её записать — ничего не меняется. */
function rbzp(l) {
	var o = {},
		n = 0;
	for (var i = 0; i < l.length; i++) {
		var k = l.key(i),
			m = k && k.indexOf("topic.cgi") > -1 && rbzr(l[k]);
		if (m && /[,*]/.test(m[2])) {
			o[k] = m[1] + rbzt(m[2]) + m[3];
			n++
		}
	};
	if (!n) return;
	try {
		var c = {};
		try {
			c = JSON.parse(l["bk.comma"]).r || {}
		} catch (e) {};
		for (var k in o) k in c || (c[k] = l[k]);
		l["bk.comma"] = JSON.stringify({
			d: new Date().toISOString(),
			v: "1.6.27",
			r: c
		})
	} catch (e) {
		return
	};
	for (var k in o) l[k] = o[k]
};
