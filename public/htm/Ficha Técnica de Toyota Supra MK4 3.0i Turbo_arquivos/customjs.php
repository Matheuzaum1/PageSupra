var hamburger = document.querySelector('.hamburger');
hamburger.addEventListener("click", function () {
	var menu = document.querySelector('.menu');
	menu.classList.toggle('open');

    if(document.querySelector(".menu.open") != null)
	{
      document.querySelector(".menuOverLay").style.display = "block";
    } else
	{
      document.querySelector(".menuOverLay").style.display = "none";
    }

	var flags = document.querySelector(".flags.openf");

	if (flags != null)
		flags.classList.remove("openf");

});

function isVisible(element)
{
	if (element)
	{
		if (element.offsetWidth > 0 && element.offsetHeight > 0)
			return true;
	}
}

var currentFlag = document.querySelector('.currentFlag');
currentFlag.addEventListener("click", function () {
	var flags = document.querySelector('.flags');
	flags.classList.toggle('openf');

	if(document.querySelector(".flags.openf") != null)
	{
		document.querySelector(".menuOverLay").style.display = "block";
	}
	else {
		document.querySelector(".menuOverLay").style.display = "none";
	}

	var menu = document.querySelector(".menu.open");

	if (menu != null)
		menu.classList.remove("open");
});

var backButton = document.querySelector('.backButton');
backButton.addEventListener("click", function ()
{
	document.querySelector(".menuOverLay").style.display = "none";
	var menu = document.querySelector('.menu');
	menu.classList.remove("open");
});

document.onmouseup =  function (e) {
	var container = document.querySelectorAll('.hamburger, .menu.open, .flags.openf, .currentFlag, .carMoto, .result_menu, .menu_arrow');
	var containerElements = Array.from(container);
	var containerElementsWithTarget = containerElements.filter(function(i) {
		return i == e.target;
	});
	if (container !== e.target && containerElementsWithTarget.length === 0)
    {	
    	var menu = document.querySelector(".menu.open");
    	var flags = document.querySelector(".flags.openf");
    	var menuoverlay = document.querySelector(".menuOverLay");
    	var carmoto = document.querySelector(".carMoto");
    	
		if (menu !== null)
			menu.classList.remove("open");
		if (flags !== null)
			flags.classList.remove("openf");
		if (menuoverlay !== null)
			menuoverlay.style.display = "none";
		if (carmoto !== null)
		{
			carmoto.style.display = "none";
			document.querySelector(".menu_arrow").classList.remove("menu_up");
			document.querySelector(".menu_arrow").classList.add("menu_down");
		}
	}
}

var selectmake = document.querySelector('#dynamic_select');
if (selectmake)
{
	selectmake.addEventListener("change", function () {
		var url = this.value;
		if (url) { // require a URL
			window.location = url; // redirect
		}
		return false;
	});
}

var selectyears = document.querySelector('#years_select');
if (selectyears)
{
	selectyears.addEventListener("change", function () {
		var url = this.value;
		if (url) { // require a URL
			window.location = url; // redirect
		}
		return false;
	});
}

var selectversion = document.querySelector('.otherSelect');
if (selectversion)
{
	selectversion.addEventListener("change", function () {
		var url = this.value;
		if (url) { // require a URL
	        window.location = url; // redirect
	    }
	    return false;
	});
}

/*
document.querySelector(".compareText, .closeComparator, div:not(.minis)").onclick = function(){
    document.querySelector(".comparatorBox").slideToggle(function(){
      if(isVisible(document.querySelector(".comparatorBox"))){
        document.querySelector(".compareText span").innerHTML = "Add To Compare";
      } else {
        document.querySelector(".compareText span").innerHTML = "Compare With Another Car";
      }
	});
} */

var minisCloseComparator = document.querySelector(".minis.closeComparator");
if (minisCloseComparator)
{
	minisCloseComparator.onclick = function() {
	    var id = this.dataset.id;
	    document.getElementById(id).remove();
	}
}

var homeModels = document.querySelectorAll('div.home_models');

for (var i=0; i<homeModels.length; i++)
{
	var elem = homeModels[i];
	elem.onmouseover = function() {
        this.firstElementChild.style.display = "none";
    };
    
    elem.onmouseout = function() {
        this.firstElementChild.style.display = "block";
    };
}

function filterModels(str)
{
	let allModels = document.querySelectorAll('.right_column a.themodel');
	allModels.forEach(function(item) {
		let checkStr = item.querySelector('h2').innerHTML.trim().toLowerCase();
		if (!checkStr.includes(str.toLowerCase()))
		{
			item.style.display = 'none';
		}
		else
		{
			item.style.display = '';
		}
	});
}

class SmartShareButton
{
	constructor(buttonId, options = {})
	{
		this.button = document.getElementById(buttonId);

		// Default options
		this.options = {
			url: window.location.href,
			title: document.title,
			text: '',
			...options
		};

		this.init();
	}

	init()
	{
		if (!this.button) return;

		this.button.addEventListener('click', (e) =>
		{
			e.preventDefault();
			this.handleShare();
		});
	}

	// Detect if device likely supports native sharing
	canUseNativeShare()
	{
		return 'navigator' in window &&
			'share' in navigator &&
			/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
	}

	async handleShare()
	{
		if (this.canUseNativeShare())
		{
			await this.nativeShare();
		} else
		{
			await this.copyToClipboard();
		}
	}

	async nativeShare()
	{
		try
		{
			await navigator.share({
				title: this.options.title,
				text: this.options.text,
				url: this.options.url
			});
		} 
		catch (error)
		{
			if (error.name !== 'AbortError')
			{
				await this.copyToClipboard();
			}
		}
	}

	async copyToClipboard()
	{
		try
		{
			if (navigator.clipboard && window.isSecureContext)
			{
				await navigator.clipboard.writeText(this.options.url);
			} 
			else
			{
				this.fallbackCopyToClipboard(this.options.url);
			}
		} 
		catch (error)
		{
			console.error('Failed to copy to clipboard:', error);
		}
	}

	fallbackCopyToClipboard(text)
	{
		const textArea = document.createElement('textarea');
		textArea.value = text;
		textArea.style.position = 'fixed';
		textArea.style.left = '-999999px';
		textArea.style.top = '-999999px';
		document.body.appendChild(textArea);
		textArea.focus();
		textArea.select();

		try
		{
			document.execCommand('copy');
		} 
		catch (error)
		{
			throw new Error('Fallback copy failed');
		}

		document.body.removeChild(textArea);
	}
}


