import React from 'react'

const Header = () => {
  return (
    <div className='clr'>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">

          <a className="navbar-brand fw-bold" href="#"><img src="assets/logo2.png" alt="" /></a>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
              </li>

              {/* Men */}
              <li className="nav-item">
                <a className="nav-link" href="#">Men</a>
              </li>

              {/* Women */}
              <li className="nav-item">
                <a className="nav-link" href="#">Women</a>
              </li>

              {/* Kids */}
              <li className="nav-item">
                <a className="nav-link" href="#">Kids</a>
              </li>

              {/* Beauty Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  Beauty
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Makeup</a></li>
                  <li><a className="dropdown-item" href="#">Skin Care</a></li>
                  <li><a className="dropdown-item" href="#">Hair Care</a></li>
                  <li><a className="dropdown-item" href="#">Perfumes</a></li>
                </ul>
              </li>

            </ul>

            {/* Search Box */}
            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search for products"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>

          </div>
        </div>
      </nav>
    </div>
  )
}

export default Header;
