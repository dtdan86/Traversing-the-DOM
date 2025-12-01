$(document).ready(function(){
	var item_count = 0;
	var delete_btn_html = "<span class='del'>Remove</span>";
	
	$(".add").on('click',function(){
		
		var name = $(this).attr("name");
		item_count += 1;
		if (item_count > 0) {
			$("#empty").hide();
		}
		$(this).hide();
		$("#cart").after("<li>" + name + " " + delete_btn_html + "</li>");
		$(".del").on('click',function(){
			item_count -= 1;
			var text = $(this).parent().text();
			name = text.replace(' Remove','');
			$("[name='"+name+"']").show();
			if (item_count == 0) {
				$("#empty").show();
			}
			$(this).parent().remove();
			$(this).Event.stopPropagation();
		});
	});
	
	$(".rating").children().on('click', function(e){
		var element = e.target
		element.src = "staron.gif";
		var id = element.id;
		var id_selector = "#" + id;
		//var id_number =  parseInt(id);
		$(id_selector).nextAll().attr('src', 'staroff.gif');
		$(id_selector).prevAll().attr('src', 'staron.gif');

		//var parent = element.parent();
		//alert('parent');
		//var indexofTarget = Array.from(element.parentElement().children()).indexOf(element);
		//alert("indexofTarget");
		//var parent = element.parent();
		//$(element.tagName).prev().src = "staron.gif";
		//alert(next_element);
//		alert(prevs_element);
//		$.each(next_element, function(i, elt){
//			alert(i);
//			alert(elt);
//		});
		

	});
	

});// JavaScript Document