import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the Codédex homepage", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain('class="codedex"');
    expect(markup).toContain("The most fun and beginner-friendly way to learn to code.");
  });

  it("renders the signup page at /signup", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/signup"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain("Create an account to save your progress");
  });

  it("renders the login page at /login", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/login"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain("Sign in to continue your coding adventure");
  });

  it("renders the dashboard page at /home with local assets", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/home"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain("User Dashboard");
    expect(markup).toContain("/sites/codedex/images/coin-cropped.png");
    expect(markup).toContain('class="main-col"');
    expect(markup).toContain("Jump back in");
    expect(markup).toContain('class="sidebar"');
    expect(markup).toContain("WRAPPED");
    expect(markup).toContain('href="/java"');
    expect(markup).not.toContain("firebasestorage.googleapis.com");
  });

  it("keeps the Java course link local on the homepage", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/codedex"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain('href="/java"');
    expect(markup).not.toContain('href="https://www.codedex.io/java"');
  });

  it("renders the Java course page at /java and on its subroutes", () => {
    const javaMarkup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/java"]}>
        <App />
      </MemoryRouter>,
    );

    expect(javaMarkup).toContain('class="codedex codedex-java"');
    expect(javaMarkup).toContain("<h1>Java</h1>");
    expect(javaMarkup).toContain('href="/java/01-first-program"');

    const lessonMarkup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/java/2"]}>
        <App />
      </MemoryRouter>,
    );

    expect(lessonMarkup).toContain('class="codedex codedex-java"');
    expect(lessonMarkup).toContain("<h1>Java</h1>");
  });

  it("renders the Java exercise at /exercie", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/exercie"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain("02. Hello World");
    expect(markup).toContain("Click");
    expect(markup).toContain("Run");
  });

  it("renders the CodeCampus welcome screen at /campus when signed out", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/campus"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain('class="campus"');
    expect(markup).toContain("CodeCampus");
    expect(markup).toContain("Se connecter");
    expect(markup).toContain("Créer un compte");
    expect(markup).toContain("Élèves");
    expect(markup).toContain("Professeurs");
  });

  it("also serves CodeCampus at /codecampus", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/codecampus"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain('class="campus"');
    expect(markup).toContain("La salle de classe,");
  });

  it("routes an exercise slug to the exercise page", () => {
    const markup = renderToStaticMarkup(
      <MemoryRouter initialEntries={["/java/02-hello-world"]}>
        <App />
      </MemoryRouter>,
    );

    expect(markup).toContain('class="app"');
    expect(markup).toContain("Submit answer");
    expect(markup).toContain("02. Hello World");
  });
});
