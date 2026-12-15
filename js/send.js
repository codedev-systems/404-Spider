$(document).ready(function(){
	$("#web_crawling_button").click(()=>{
        $('#web_crawling_button').html("<span class='spinner-border spinner-border-sm'></span>")
		$('#web_crawling_button').prop('disabled', true)
        
        $.ajax({
			url: "../php/api.php",
			method:"post", //método de envio
            data: $('#url_form').serialize(),
			dataType: "json",
			success: function(results){
                alert("Rastreamento concluído!");

                lines = ""
                if(results["error"]){
                    lines = `<tr><td colspan=\"4\" class=\"text-center text-danger table-danger\">${results["error"]}</td></tr>`
                }else{
                    if(results.length !== 0){
                        for(let i = 0; i < results.length; i++){
                            lines += "<tr>"
                            lines += "<td class=\"text-secondary\">"+results[i]["URL"]+"</td>"
                            
                            if(results[i]["Code"] >= 200 && results[i]["Code"] < 300){
                                lines += "<td class=\"text-center text-success\">"+results[i]["Code"]+"</td>"
                                lines += "<td class=\"text-center text-success\">"+results[i]["Status"]+"</td>"
                                lines += "<td class=\"text-center text-success\">"+results[i]["Source"]+"</td>"
                            }else{
                                lines += "<td class=\"text-center text-danger\">"+results[i]["Code"]+"</td>"
                                lines += "<td class=\"text-center text-danger\">"+results[i]["Status"]+"</td>"
                                lines += "<td class=\"text-center text-danger\">"+results[i]["Source"]+"</td>"
                            }

                            lines += "</tr>"
                        }
                    }else{
        			    lines = "<tr><td colspan=\"4\" class=\"text-center text-primary table-primary\">Parabéns, seu site está Ok!</td></tr>"
                    }
                }

                $("tbody").html(lines)
                $('#web_crawling_button').html("Rastrear")
                $('#web_crawling_button').prop('disabled', false)
			},
			error: function(jqXHR, textStatus, errorThrown) {
                $('#web_crawling_button').html("Rastrear")
                $('#web_crawling_button').prop('disabled', false)
			}
		})
    })
})