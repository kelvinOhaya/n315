const auth = /*html*/ `
  <section class="page auth-page" aria-labelledby="auth-heading">
    <h1 id="auth-heading" tabindex="-1">Sign In</h1>
    <div class="auth-page__modes" role="group" aria-label="Account form">
      <button type="button" data-auth-mode="signin" aria-pressed="true" aria-controls="loginForm">Sign In</button>
      <button type="button" data-auth-mode="signup" aria-pressed="false" aria-controls="signupForm">Sign Up</button>
    </div>
    <form id="loginForm">
      <label for="email">Email address</label>
      <input type="email" id="email" autocomplete="username" required>
      <label for="password">Password</label>
      <input type="password" id="password" autocomplete="current-password" minlength="6" required>
      <button class="auth-page__submit" type="submit">Sign In</button>
      <p class="auth-page__prompt">Don't have an account? <button type="button" data-auth-mode="signup">Sign up</button></p>
    </form>
    <form id="signupForm" novalidate hidden>
      <label for="signup-name">Name</label>
      <input type="text" id="signup-name" autocomplete="name" required>
      <label for="signup-email">Email address</label>
      <input type="email" id="signup-email" autocomplete="email" required>
      <label for="signup-password">Password</label>
      <input type="password" id="signup-password" autocomplete="new-password" minlength="6" required>
      <label for="signup-confirm">Confirm password</label>
      <input type="password" id="signup-confirm" autocomplete="new-password" required>
      <button class="auth-page__submit" type="submit">Create Account</button>
      <p class="auth-page__prompt">Already have an account? <button type="button" data-auth-mode="signin">Sign in</button></p>
    </form>
    <p class="auth-page__feedback" id="loginFeedback" role="status"></p>
    <a href="#home">Back to shopping</a>
  </section>
`;

export default auth;
