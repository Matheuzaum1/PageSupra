var MIN_LENGTH = 3;
var ackeyw = document.getElementById('autocomplete-keyword');
var ackeyw1 = document.getElementById('autocomplete-keyword1');
var ackeyw2 = document.getElementById('autocomplete-keyword2');
var ackeyw3 = document.getElementById('autocomplete-keyword3');
var inputTimer = 800;

ackeyw.addEventListener('keyup', function (e)
{
	if (this.value !== this.getAttribute("strsent"))
		setTimeout(doAutoComplete(this, ''), inputTimer);
	keyUpEnter(e, '');
}, false);

ackeyw.addEventListener('keydown', function (e)
{
	clearTimeout(inputTimer);
}, false);

ackeyw.addEventListener('focus', function (e)
{
	this.inputmode = "text";
	setTimeout(doAutoComplete(this, ''), inputTimer);
	doFocus(this, '');
}, false);


if (ackeyw1)
{
	ackeyw1.addEventListener('keyup', function (e)
	{
		if (this.value !== this.getAttribute("strsent"))
			setTimeout(doAutoComplete(this, '1'), inputTimer);
		keyUpEnter(e, '1');
	}, false);
	
	ackeyw1.addEventListener('keydown', function (e)
	{
		clearTimeout(inputTimer);
	}, false);

	ackeyw1.addEventListener('focus', function (e)
	{
		this.inputmode = "text";
		setTimeout(doAutoComplete(this, '1'), inputTimer);
		doFocus(this, '1');
	}, false);
}

if (ackeyw2)
{
	ackeyw2.addEventListener('keyup', function (e)
	{
		if (this.value !== this.getAttribute("strsent"))
			setTimeout(doAutoComplete(this, '2'), inputTimer);
		keyUpEnter(e, '2');
	}, false);
	
	ackeyw2.addEventListener('keydown', function (e)
	{
		clearTimeout(inputTimer);
	}, false);

	ackeyw2.addEventListener('focus', function (e)
	{
		this.inputmode = "text";
		setTimeout(doAutoComplete(this, '2'), inputTimer);
		doFocus(this, '2');
	}, false);
}

if (ackeyw3)
{
	ackeyw3.addEventListener('keyup', function (e)
	{
		if (this.value !== this.getAttribute("strsent"))
			setTimeout(doAutoComplete(this, '3'), inputTimer);
		keyUpEnter(e, '3');
	}, false);
	
	ackeyw3.addEventListener('keydown', function (e)
	{
		clearTimeout(inputTimer);
	}, false);

	ackeyw3.addEventListener('focus', function (e)
	{
		this.inputmode = "text";
		setTimeout(doAutoComplete(this, '3'), inputTimer);
		doFocus(this, '3');
	}, false);
}

function keyUpEnter(event, acBox)
{
	if (event.keyCode === 13)
	{
		event.preventDefault();
		location.href = document.querySelector('.ggsearch' + acBox + ' .ggsearch_results_elems a').href;
	}
}

function childOf(node, parent) 
{
    var child = node;
    while (child !== null) {
        if (child === parent) return true;
        child = child.parentNode;
    }
    return false;   
}

document.addEventListener('click', function (e)
{
	if (ackeyw !== e.target && !childOf(e.target, document.querySelector('.ggsearch_results_elems')))
		clearResults('.ggsearch');
	
	if (ackeyw1 !== e.target && !childOf(e.target, document.querySelectorAll('.ggsearch_results_elems')[1]))
	{
		clearResults('.ggsearch1');
	}
	if (ackeyw2 !== e.target && !childOf(e.target, document.querySelectorAll('.ggsearch_results_elems')[2]))
	{	
		clearResults('.ggsearch2');
	}
	if (ackeyw3 !== e.target && !childOf(e.target, document.querySelectorAll('.ggsearch_results_elems')[3]))
	{
		clearResults('.ggsearch3');
	}
}, false);

function mouseoverAction(el)
{
	el.classList.add('gautocomplete-car-box_selected');
}

function mouseoutAction(el)
{
	el.classList.remove('gautocomplete-car-box_selected');
}

function clearBox(el)
{
	document.querySelector(el + ' input').value='';
	document.querySelector(el + ' .ggsearch_results_elems').innerHTML = '';
}

function clearResults(el)
{
	var elem = document.querySelector(el + ' .ggsearch_results_elems');
	
	if (elem !== null)
		elem.innerHTML = '';
}

function openggSearch(el)
{
	document.querySelector(el).classList.add('ggsearch_expand');
	document.querySelector(el + ' .ggsearch_btn_back').classList.remove('ggsearch_hide');
	document.querySelector(el + ' .ggsearch_input_clear').classList.remove('ggsearch_hide');
	document.querySelector(el + ' .ggsearch_btn_back').classList.add('ggsearch_show');
	document.querySelector(el + ' .ggsearch_input_clear').classList.add('ggsearch_show');
	if (document.querySelector(el + ' input[name=btnsubmit]') !== null)
	{
		document.querySelector(el + ' input[name=btnsubmit]').classList.add('srcbtn_hide');
		document.querySelector(el + ' input[name=btnsubmit]').classList.remove('srcbtn_show');
	}
	document.querySelector(el + ' .ggsearch_input').classList.add('ggsearch_input_bg_fullsrc');
	document.querySelector(el + ' input[name=q]').classList.add('ggsearch_input_font_fullsrc');
	//document.querySelector('input[name=q]').focus();
}

function closeggSearch(el)
{
	document.querySelector(el).classList.remove('ggsearch_expand');
	document.querySelector(el + ' .ggsearch_btn_back').classList.remove('ggsearch_show');
	document.querySelector(el + ' .ggsearch_input_clear').classList.remove('ggsearch_show');
	document.querySelector(el + ' .ggsearch_btn_back').classList.add('ggsearch_hide');
	document.querySelector(el + ' .ggsearch_input_clear').classList.add('ggsearch_hide');
	if (document.querySelector(el + ' input[name=btnsubmit]') !== null)
	{
		document.querySelector(el + ' input[name=btnsubmit]').classList.remove('srcbtn_hide');
		document.querySelector(el + ' input[name=btnsubmit]').classList.add('srcbtn_show');
	}
	document.querySelector(el + ' .ggsearch_input').classList.remove('ggsearch_input_bg_fullsrc');
	document.querySelector(el + ' input[name=q]').classList.remove('ggsearch_input_font_fullsrc');
	clearBox(el);
}

function getComparable(toQueue, pos)
{
	var currentCompare = window.location.href;
	var compareListTemp = currentCompare.substring(currentCompare.indexOf(comparatorLink), currentCompare.length).replace(comparatorLink, '');
	if (compareListTemp.length > 0)
		compareListTemp = compareListTemp.split('/');
	if (Array.isArray(compareListTemp) || compareListTemp.length > 0)
	{
		var compareList = compareListTemp[1];
		if (compareList !== '')
		{
			compareItems = compareList.split(',');
			var toGo = '';
			for (i = 0; i < 3; i++)
			{
				if (pos - 1 == i)
				{
					if (i > 0)
						toGo += ',';
					toGo += toQueue;
				}
				else
				{
					if (compareItems[i] !== undefined)
					{
						if (i > 0)
							toGo += ',';
						toGo += compareItems[i];
					}
				}
			}
		}
	}
	else
	{
		return toQueue;
	}

	return toGo;
}

function doAutoComplete(elem, id)
{
	var keyword = elem.value;

	if (keyword.length >= MIN_LENGTH)
	{
		var xhr = new XMLHttpRequest();
		xhr.timeout = 1000;
		if (id.length > 0)
		{
			xhr.open('GET', '/autocomplete/auto-complete.php?keyword=' + keyword + '&compare=1');
		}
		else
		{
			xhr.open('GET', '/autocomplete/auto-complete.php?keyword=' + keyword);
		}
		
		xhr.onload = function ()
		{	
			if (xhr.status === 200)
			{
				elem.setAttribute("strsent", elem.value);
				var acst = document.querySelector('.ggsearch' + id + ' .ggsearch_results_elems');
				acst.innerHTML = '';
				var results = JSON.parse(xhr.responseText);

				var counter = 0;

				for (var i = 0; i < results.length; i++)
				{
					if (results[i].AHREF)
					{
						var carSpecsPrefix = '';
                    	if (results[i].CARS == 1)
                    	{
                    		carSpecsPrefix = jsLang + carspecsLink + '/';
                    	}
                    	
						var acstChild = document.createElement('a');
						if (id)
						{
							acstChild.href = '/' + jsLang + comparatorLink + '/' + getComparable(results[i].ASSET_ID, id);
						}
						else
						{
							acstChild.href = '/' + carSpecsPrefix + results[i].AHREF;
						}
						
						acstChildHtml = '<li class="ggsearch_results_child"><div onmouseover="mouseoverAction(this)" onmouseout="mouseoutAction(this)" class="gautocomplete-car-box';
						if (i == 0)
							acstChildHtml += ' gautocomplete-car-box_selected';
						acstChildHtml += '"><div style="width:60px">';
						if (results[i].IMAGE)
							acstChildHtml += '<img class="gtop_image" style="max-height:48px" src="' + results[i].IMAGE + '" />';
						acstChildHtml += '</div><div style="height:100%">' + results[i].LABEL + '</div></div></li>';
						acstChild.innerHTML = acstChildHtml;
						acst.appendChild(acstChild);
					}

					counter++;
				}
			}
			else
			{
				console.log('Request failed.  Returned status of ' + xhr.status);
			}
		};

		xhr.send();
	}
}

function doFocus(elem, id)
{
	if (elem.value === jsLangSearch)
		elem.value = '';
}

