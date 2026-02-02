async function getProfile() {
    try {
        // 1. The Action: This returns a PROMISE
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        let response2 = await fetch('https://jsonplaceholder.typicode.com/posts/2');

        // 2. Checking if the "Receipt" is valid
        
        if (!response.ok || !response2.ok) {
            throw new Error(`User not found`); 
        }

        // 3. Converting the raw data (another Promise)
        let data = await response.json();
        let data2 = await response2.json();
        console.log("User Found:", data.title);
        console.log("User Found:", data2.title);

    } catch (error) {
        // 4. The Safety Net: This only runs if the fetch FAILS
        console.log("System Error:", error.message);
    }
}

getProfile();
