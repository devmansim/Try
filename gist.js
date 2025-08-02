const username = document.querySelector('.username');
const password = document.querySelector('.password');
const email = document.querySelector('.email');
const signUp = document.querySelector('.sign-up');
const error = document.querySelector('.error');
async function loadGist() {
  try{
  const response = await fetch('https://gist.githubusercontent.com/superMind1233/0b69872a69b197827ccc643e00d1df0a/raw/data.json');
  const data = await response.json();
  console.log(data);
  } catch(error) {
    console.log(error);
  }
}
loadGist();
function hCaptchaCallback() {
  error.innerHTML = "✔️ reCaptcha passed";
  error.style.color = 'green';
  checkFields();
}
function hCaptchaExpired() {
  error.innerHTML = "reCaptcha expired";
}
function hCaptchaError() {
  error.innerHTML = "reCaptcha failed";
}
function checkFields() {
  if(username.value.length === 0 && email.value.length === 0 &&
  password.value.length === 0) {
    error.innerHTML = 'Fill all required fields';
  username.style.borderColor = 'red';
  email.style.borderColor = 'red';
  password.style.borderColor = 'red';
  username.addEventListener('click', () => {
    returnDefault(username);
  });
  password.addEventListener('click', () => {
    returnDefault(password);
  });
  email.addEventListener('click', () => {
    returnDefault(email);
  })
    error.style.color = 'red';
  } else if (username.value.length < 5) {
    error.innerHTML = 'it is invalid username';
    username.style.borderColor ='red';
    username.addEventListener('click', () => {
      returnDefault(username);
    })
  } else if (!email.value.includes('@gmail.com')) {
    error.style.color = 'red';
    error.innerHTML = 'invalid email';
    email.style.borderColor ='red';
    email.addEventListener('click', () => {
      returnDefault(email);
    })
  } else if (password.value.length < 8) {
    error.style.color = 'red';
    error.innerHTML = 'invalid password <br><br><ui><li>Must be at lease 8 characters</ui>';
     password.style.borderColor ='red';
    password.addEventListener('click', () => {
      returnDefault(password);
    }
    )
  } else {
    error.innerHTML = '✔️ successfully signed-up';
    error.style.color = 'green';
    username.style.borderColor = 'green';
    email.style.borderColor = 'green';
    password.style.borderColor = 'green';
    signUping();
  }
}
signUp.addEventListener("click", () => {
  checkFields();
})
function returnDefault(el) {
  el.style.borderColor = 'white';
}
async function signUping() {
  const githubToken = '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';
  const GIST_ID = "0b69872a69b197827ccc643e00d1df0a";
  const GIST_URL = `https://api.github.com/gists/${GIST_ID}`;

  try {
    // 1. Fetch existing data
    const response = await fetch(GIST_URL);
    if (!response.ok) throw new Error("Failed to fetch Gist");
    const gistData = await response.json();
    const currentData = JSON.parse(gistData.files["data.json"].content);

    // 2. Add new user (corrected email field)
    currentData.users.push({
      username: username.value,
      email: email.value, // Fixed: was using username.value
      password: password.value // ⚠️ Warning: Plain text storage is unsafe
    });

    // 3. Update Gist
    const updateResponse = await fetch(GIST_URL, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${githubToken}`,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        files: {
          "data.json": {
            content: JSON.stringify(currentData, null, 2)
          }
        }
      })
    });

    if (!updateResponse.ok) {
      const errorDetails = await updateResponse.json();
      console.error("GitHub API error:", errorDetails);
      throw new Error(`Failed to update: ${errorDetails.message}`);
    }

    console.log("Gist updated successfully!");
  } catch (error) {
    console.error("Error:", error);
    error.innerHTML = "Signup failed. Check console for details.";
    error.style.color = "red";
  }
}
/*
async function updateGist(newData) {
  const gistId = '0b69872a69b197827ccc643e00d1df0a';
  githubToken =
  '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';
  const response = await fetch(`https://api.github.com/gists/${gistId}`, {
    method : "PATCH",
    headers : {
      "Authorization" : `Bearer ${githubToken}`,
      "Content-Type" : "application/json", 
    },
    body: JSON.stringify({
      files : {
        "data.json" : {
          content : JSON.stringify(newData, null, 2),
        },
      },
    }),
  });
  if(!response.ok) throw new Error("Failed to update gist");
  return response.json();
}
*/