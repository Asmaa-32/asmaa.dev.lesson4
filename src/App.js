
function App() {
  return (
<>

  <header className="hide-mobile">
    <h1>courses front-end</h1>
    <ul className="main-ul">
      <li className="main-li">
        <a className="main-link" href="#">
          HTML
        </a>
        <ul className="sup-ul">
          <li className="sup-list">
            <a className="sup-link" href="">
              all courses
            </a>
          </li>
          <li className="sup-list">
            <a className="sup-link" href="">
              crash courses
            </a>
          </li>
          <li className="sup-list">
            <a className="sup-link" href="">
              fast courses
            </a>
          </li>
        </ul>
      </li>
      <li className="main-li">
        <a className="main-link" href="#">
          CSS
        </a>
        <ul className="sup-ul">
          <li className="sup-list">
            <a className="sup-link" href="">
              all courses
            </a>
          </li>
          <li className="sup-list">
            <a className="sup-link" href="">
              crash courses
            </a>
          </li>
          <li className="sup-list fs">
            <a className="sup-link" href="">
              mini project➕
            </a>
            <ul className="sup-sup-ul">
              <li className="sup-list sup-sup-list">
                <a className="sup-link sup-sup-link" href="">
                  project 1
                </a>
              </li>
              <li className="sup-list sup-sup-list">
                <a className="sup-link sup-sup-link" href="">
                  project 2
                </a>
              </li>
              <li className="sup-list sup-sup-list">
                <a className="sup-link sup-sup-link" href="">
                  project 3
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </li>
      <li className="main-li">
        <a className="main-link" href="#">
          javascript
        </a>
        <ul className="sup-ul">
          <li className="sup-list js">
            <a className="sup-link" href="">
              coming soon🔥
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </header>
  <header className="show-mobile">
    <h1>courses front-end</h1>
    <label className="hamburger" htmlFor="burger">
      <i className="fa-solid fa-bars" />
    </label>
    <input type="checkbox" id="burger" />
    <div className="all">
      <label className="lhtml" htmlFor="html">
        html <i className="fa-solid fa-plus" />
      </label>
      <input type="checkbox" id="html" />
      <ul className="sup-div">
        <li className="sup-list">
          <a className="sup-link" href="">
            all courses
          </a>
        </li>
        <li className="sup-list">
          <a className="sup-link" href="">
            crash courses
          </a>
        </li>
        <li className="sup-list">
          <a className="sup-link" href="">
            fast courses
          </a>
        </li>
      </ul>
      <label className="lcss" htmlFor="css">
        css <i className="fa-solid fa-plus" />
      </label>
      <input type="checkbox" id="css" />
      <ul className="sup-div">
        <li className="sup-list">
          <a className="sup-link" href="">
            all courses
          </a>
        </li>
        <li className="sup-list">
          <a className="sup-link" href="">
            crash courses
          </a>
        </li>
        <label className="lmini" htmlFor="mini">
          mini project <i className="fa-solid fa-plus" />
        </label>
        <input type="checkbox" id="mini" />
        <ul className="sup-sup-div">
          <li className="sup-list sup-sup-list">
            <a className="sup-link sup-sup-link" href="">
              project 1
            </a>
          </li>
          <li className="sup-list sup-sup-list">
            <a className="sup-link sup-sup-link" href="">
              project 2
            </a>
          </li>
          <li className="sup-list sup-sup-list">
            <a className="sup-link sup-sup-link" href="">
              project 3
            </a>
          </li>
        </ul>
      </ul>
      <label className="ljs" htmlFor="js">
        javascript <i className="fa-solid fa-plus" />
      </label>
      <input type="checkbox" id="js" />
      <ul className="sup-div">
        <li className="sup-list js">
          <a className="sup-link soon" href="">
            coming soon🔥
          </a>
        </li>
      </ul>
    </div>
  </header>
  <main>
    drop-down menu <br />
    by html and css <br />
    only
  </main>
  
  <footer>
    by Asmaa Fawzy <code>🧡</code>
  </footer>
</>

  
 );
}

export default App;
