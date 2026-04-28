document.addEventListener("DOMContentLoaded", function()
	{
		var lazyloadImages;
		//console.log('Lazy images');
		if ("IntersectionObserver" in window)
		{
			console.log('IO in window');
			lazyloadImages = document.querySelectorAll("img.lazy");
			var imageObserver = new IntersectionObserver(function(entries, observer)
				{
					entries.forEach(function(entry)
						{
							if (entry.isIntersecting || entry.intersectionRatio > 0)
							{
								var image = entry.target;
								image.src = image.dataset.src;
								image.classList.remove("lazy");
								imageObserver.unobserve(image);
							}
						});
				});

			lazyloadImages.forEach(function(image)
				{
					imageObserver.observe(image);
				});
		} 
		else
		{
			var lazyloadThrottleTimeout;
			lazyloadImages = document.querySelectorAll("img.lazy");

			function lazyload ()
			{
				if(lazyloadThrottleTimeout)
				{
					clearTimeout(lazyloadThrottleTimeout);
				}

				lazyloadThrottleTimeout = setTimeout(function()
					{
						var scrollTop = window.pageYOffset;
						
						for (var i = 0; i < lazyloadImages.length; i++)
						{
							var img = lazyloadImages[i];
							if(img.offsetTop < (window.innerHeight + scrollTop))
							{
								img.src = img.dataset.src;
								img.classList.remove('lazy');
							}
						}
						
						if(lazyloadImages.length == 0)
						{
							document.removeEventListener("scroll", lazyload);
							window.removeEventListener("resize", lazyload);
							window.removeEventListener("orientationChange", lazyload);
						}
					}, 20);
			}
			
			window.addEventListener("load", lazyload);
			document.addEventListener("scroll", lazyload);
			window.addEventListener("resize", lazyload);
			window.addEventListener("orientationChange", lazyload);
		}

		new SmartShareButton('shareBtn', null);
	});

var Css = {load:function(){let a=new XMLHttpRequest;a.onreadystatechange = function(){if(a.readyState==4 && a.status==200){let s=document.createElement('style');try{s.appendChild(document.createTextNode(a.responseText));}catch (e){s.text=a.responseText;}}};a.open("POST","/includes/css.php",!0),a.send();}}
window.addEventListener("scroll",Css.load());
