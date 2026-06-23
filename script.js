async function shortenURL() {

    const longUrl = document.getElementById("urlInput").value;

    if(longUrl === ""){
        alert("Please enter a URL");
        return;
    }

    try{

        const response = await fetch(
            "http://localhost:3000/shorten",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    originalUrl:longUrl
                })
            }
        );

        const data = await response.json();

        document.getElementById("shortUrl").innerText =
            data.shortUrl;

        document.getElementById("shortUrl").href =
            data.shortUrl;

    }
    catch(error){
        alert("Server not running!");
    }
}