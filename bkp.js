/* Копия данных фона — строка «ключ*значение**ключ*значение**». Разбор общий для фона, окна расширения и страницы.
   Служебные записи в копию не входят и из неё не берутся: backup и back — сами копии, и копия внутри копии растёт
   с каждой страницей; остальное — отметки и запасные записи, у каждого хранилища они свои. */
var RBSK = /^(backup|back|tback|bk\.topics|bk\.align|fix\.align|his)$/;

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
