<?php
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $ch = curl_init(); //Inicia
    	curl_setopt_array($ch, [
            CURLOPT_URL => 'https://seo-spider.codedev-tech.com.br/v2/link-checker/',
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => [
                'Accept: application/json',
                'Content-Type: application/json'
            ],
            CURLOPT_POSTFIELDS => json_encode([
                'site' => $_POST['site']
            ]),
            CURLOPT_RETURNTRANSFER => true
        ]);
    	$response = curl_exec($ch);
    	curl_close($ch);
    	
    	echo $response;
    } else {
        http_response_code(405);
        echo json_encode([
            "status" => "error",
            "message" => "Método inválido. Use POST."
        ]);
    }
?>