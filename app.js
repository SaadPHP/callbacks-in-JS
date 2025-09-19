/**
 * Have to implement all these steps sequentially:
 * 
 * Register the user
 * Send the welcome email
 * Login
 * Get User data
 * Display user data
 * 
 * Each step takes 1 second to complete when used setTimeout to simulate the delay.
 * After implementing the above steps, you will notice that the steps are not executed in order.
 * Other application work will show first, then with 1 second delay, all the steps will be executed almost simultaneously.
 * This is because setTimeout is asynchronous and does not block the execution of the code.
 * To fix this, you need to use callbacks, promises, or async/await to ensure 
 * that each step is completed before moving on to the next one.
 * 
 * Now, if you see, when we tweak the registerUser time to 2 seconds, the other steps are not executed in order.
 * This is because the other steps are not waiting for the registerUser to complete before starting.
 * We need to register user first before sending the email, and so on.
 * 
 * So before implementing via promises,async/await, we will first implement via callbacks.
 * Here's how we did it, we passed a callback function to registerUser, which will be called after the user is registered.
 * Inside that callback, we call the other functions in order.
 * This ensures that each step is completed before moving on to the next one.
 * 
 * Note: This is just to demonstrate the concept of callbacks. In real-world applications, 
 * using Promises or async/await is a better approach to handle asynchronous code.
 * 
 * function registerUser(callback) {
 *     setTimeout(() => {
 *         console.log('Registering user...');
 *         callback();
 *    }, 2000);
 * }
 *  registerUser(function() {
        sendWelcomeEmail();
        loginUser();
        getUserData();
        displayUserData();  
    });
    
    As you can see, we passed a function to registerUser, which will be called after the user is registered.
    Inside that function, we call the other functions in order.
    This ensures that each step is completed before moving on to the next one.
    But this approach can lead to callback hell if there are many nested callbacks. like this:
    registerUser(function() {
        sendWelcomeEmail(function() {
            loginUser(function() {
                getUserData(function() {
                    displayUserData();
                });
            });
        });
    });
    This is called callback hell and makes the code hard to read and maintain.
    To avoid callback hell, we can use Promises or async/await, which we will cover in the next sections.

    Now, Let's implement the above code with Promises and async/await in the next sections.
    Promises usually have three states: pending, fulfilled, and rejected.
    - Pending: The initial state, neither fulfilled nor rejected.
    - Fulfilled: The operation completed successfully.
    - Rejected: The operation failed.

    We can later on call the function and attach .then() and .catch() methods to handle the resolved 
    and rejected states respectively.
    Whatever we passed in the resolve function will be passed to the .then() method as an argument.

    for example: registerUser().then((message) => { console.log(message); }).catch((error) => { console.log(error); });
    Here, message will be whatever we passed in the resolve function and error will be 
    whatever we passed in the reject function.
    This way, we can handle the asynchronous code in a more readable and maintainable way.

    So, in order to implement the above code with Promises, we will create a new Promise for each 
    function and resolve it after the setTimeout is completed.
    We can then implement the method chaining with .then() and .catch() methods.
    It will look much better in comparison to the callback hell we saw earlier.

    One more thing to note here is, whatever we pass through resolve will be handled by .then()
    and whatever we pass through reject will be handled by .catch(), also when we use reject, 
    we have to return from the function
    otherwise, the code will continue to execute and will call resolve as well, which is not what we want.
    So unlike, resolve(), we will type return reject() to stop the execution of the function.


    Practical implementation of Promises:
    function registerUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Registering user...');
            resolve();
            console.log('User registered');
        }, 2000);
    });
}

function sendWelcomeEmail() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Sending welcome email...');
            resolve();
            console.log('Welcome email sent');
        }, 1000);
    });
}
function loginUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => { 
            console.log('Logging in user...');
            resolve();
            console.log('User logged in');
        }, 1000);
    });
}

function getUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Getting user data...');
            resolve();
            console.log('User data retrieved');
        }, 1000);
    });
}

function displayUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Displaying user data...');
            resolve();
            console.log('User data displayed');
        }, 1000);
    });
}

registerUser()
    .then(sendWelcomeEmail)
    .then(loginUser)
    .then(getUserData)
    .then(displayUserData)
    .catch((err) => {
        console.log('Error:', err);
    })

    -------------------------------------------------------------------
    But wait, there's more! We can make this code even cleaner and more readable by using async/await.
    Async/await is a syntactic sugar over Promises and makes the asynchronous code look like synchronous code.
    It allows us to write asynchronous code in a more readable and maintainable way.

    Here's how we can implement the above code with async/await:
    We don't have to make any changes in the Promise functions, we just have to create an async function 
    and use await keyword before calling the Promise functions.

    Implementation of async/await is as follows in the code below: (we have used try/catch block to handle errors)
    and as authenticate is an async function, it will return a Promise, so we can use .then() 
    and .catch() methods to handle the resolved and rejected states respectively.
 */

function registerUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Registering user...');
            resolve();
            console.log('User registered');
        }, 2000);
    });
}

function sendWelcomeEmail() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Sending welcome email...');
            resolve();
            console.log('Welcome email sent');
        }, 1000);
    });
}
function loginUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => { 
            console.log('Logging in user...');
            resolve();
            console.log('User logged in');
        }, 1000);
    });
}

function getUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Getting user data...');
            resolve();
            console.log('User data retrieved');
        }, 1000);
    });
}

function displayUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Displaying user data...');
            resolve();
            console.log('User data displayed');
        }, 1000);
    });
}

const authenticate = async () => {
    try{
        await registerUser();
        await sendWelcomeEmail();
        await loginUser();
        await getUserData();
        await displayUserData();
    }catch(err){
        console.log('Error:', err);
    }
}

authenticate().then(() => {
    console.log('All operations completed successfully.');
}).catch((err) => {
    console.log('Error in authentication:', err);
});

console.log('Other application work.');