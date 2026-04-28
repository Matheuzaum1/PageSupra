if (typeof NodeList.prototype.forEach !== 'function')
{
	NodeList.prototype.forEach = Array.prototype.forEach;
}
window.onload = function()
{
	var carMoto = document.querySelector(".carMoto");
	var carMotoDiv = document.querySelectorAll(".carMoto > div");
	var result = document.querySelector(".result_menu");
	var outputMenu = document.querySelector(".output_menu");
	var arrow = document.querySelector(".menu_arrow");
	
	
	outputMenu.addEventListener("click",function(e)
		{
			e.preventDefault();
			if (carMoto.style.display != 'none')
			{
				carMoto.style.display = 'none';
				arrow.classList.remove("menu_up");
				arrow.classList.add("menu_down");
				
			}
			else
			{
				carMoto.style.display = 'flex';
				arrow.classList.remove("menu_down");
				arrow.classList.add("menu_up");
			}
		})

	carMotoDiv.forEach( function(element, index)
		{
			element.addEventListener("click",function()
				{
					carMotoDiv.forEach( function(elementUnder, index)
						{
							elementUnder.style.order = "0";
							elementUnder.classList.remove('active');
						})
					result.innerHTML = "";
					result.innerHTML = element.innerHTML;
					element.style.order = "-1";
					element.classList.add('active');
					carMoto.style.display = 'none';
					arrow.classList.remove("menu_up");
					arrow.classList.add("menu_down");
				})
		});
}