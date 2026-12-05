import Link from "next/link";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h3 id="wd-name">Dhara Patel</h3>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4</Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">Lab 5: RESTful Web APIs</Link>
        </li>
        <li>
          <Link href="/labs/lab6" id="wd-lab6-link">Lab 6: MongoDB</Link>
        </li>
        <li>
          <Link href="/">Kambaz</Link>
        </li>
        <li>
          <a
            id="wd-github"
            href="https://github.com/pateldhara-lab/webdev-client"
            target="_blank"
            rel="noreferrer"
          >
            GitHub repository (webdev-client)
          </a>
        </li>
        <li>
          <a
            id="wd-server-github"
            href="https://github.com/pateldhara-lab/webdev-server"
            target="_blank"
            rel="noreferrer"
          >
            GitHub repository (webdev-server)
          </a>
        </li>
        <li>
          <a id="wd-server-url" href={HTTP_SERVER} target="_blank" rel="noreferrer">
            Deployed server: {HTTP_SERVER}
          </a>
        </li>
      </ul>
    </div>
  );
}
