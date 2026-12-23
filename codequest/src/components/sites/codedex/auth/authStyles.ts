export const AUTH_STYLES = `
  .su.codedex {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: #0f172a;
    background-image: url("/sites/codedex/images/sginup.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    color: #f8fafc;
    box-sizing: border-box;
  }

  .su.codedex .su-header {
    width: 100%;
    position: relative;
    z-index: 20;
    flex-shrink: 0;
  }

  .su.codedex .su-main {
    flex: 1;
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 6rem 1.5rem 3rem;
  }

  .su.codedex .su-hello {
    font-size: 1.25rem;
    line-height: 1.6;
    text-align: center;
    margin: 0 0 1.75rem;
    max-width: 32rem;
    width: 100%;
  }

  .su.codedex .su-card {
    width: 100%;
    max-width: 24rem;
    box-sizing: border-box;
    background: #1e293b;
    border: 2px solid #334155;
    border-radius: 0.75rem;
    padding: 1.5rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
  }

  .su.codedex .su-social {
    display: flex;
    gap: 0.75rem;
    width: 100%;
  }

  .su.codedex .su-pixel {
    box-sizing: border-box;
    flex: 1;
    width: 100%;
    padding: 0.7rem 0.75rem;
    border: 2px solid #475569;
    border-radius: 0.5rem;
    background: #0f172a;
    color: #f8fafc;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.85rem;
    line-height: 1.2;
    text-align: center;
    transition: background 0.2s, border-color 0.2s;
  }

  .su.codedex .su-pixel:hover {
    background: #1e293b;
    border-color: #64748b;
  }

  .su.codedex .su-or {
    text-align: center;
    margin: 1rem 0;
    color: #94a3b8;
    font-size: 0.875rem;
  }

  .su.codedex .su-field {
    position: relative;
    margin-bottom: 0.875rem;
    width: 100%;
  }

  .su.codedex .su-field input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.7rem 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid #475569;
    background: #0f172a;
    color: #f8fafc;
    font-size: 0.9rem;
    outline: none;
  }

  .su.codedex .su-field input:focus {
    border-color: #facc15;
  }

  .su.codedex .su-field input[name="password"] {
    padding-right: 4.25rem;
  }

  .su.codedex .su-eye {
    position: absolute;
    right: 0.5rem;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: none;
    color: #94a3b8;
    cursor: pointer;
    font-size: 0.75rem;
    padding: 0.25rem;
  }

  .su.codedex .su-eye:hover {
    color: #f8fafc;
  }

  .su.codedex .su-error {
    color: #f87171;
    font-size: 0.85rem;
    margin: 0 0 0.75rem;
    line-height: 1.4;
  }

  .su.codedex .su-submit {
    width: 100%;
    background: #facc15;
    color: #0f172a;
    border-color: #eab308;
    margin-top: 0.5rem;
    padding: 0.8rem 1rem;
    font-size: 0.95rem;
  }

  .su.codedex .su-submit:hover {
    background: #eab308;
  }

  .su.codedex .su-small {
    margin: 0.85rem 0 0;
    font-size: 0.78rem;
    line-height: 1.5;
    text-align: center;
    color: #94a3b8;
  }

  .su.codedex .su-small a {
    color: #facc15;
    text-decoration: underline;
  }

  .su.codedex .su-footer {
    width: 100%;
    margin-top: auto;
    flex-shrink: 0;
  }
`;
