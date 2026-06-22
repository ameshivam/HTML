// event register
        document.getElementById("myDIV").addEventListener("mousemove", genRandomNum)

        // windsurf.Refactor|Explain|Generate Function Comment | x
        function genRandomNum() {
            document.getElementById("demo").innerHTML = Math.random()
        }

        // windsurf:Refactor|Explain|Generate Function Comment | x
        function removeHandler() {
            // event remove
            document.getElementById("myDIV").removeEventListener("mousemove", genRandomNum)
        }