import { Link, NavLink } from 'react-router';

function Home() {
  return (
    <div className="p-5 mb-4 bg-dark text-white rounded-3">
      <div className="container-fluid py-5">
        <h1 className="display-5 fw-bold">
          Welcome to GameVault
        </h1>

        <p className="fs-4">
          Manage your personal video game collection using the
          GameVault React application.
        </p>

        <Link className="btn btn-primary btn-lg me-2" to="/games">
          View Games
        </Link>

        <Link className="btn btn-outline-light btn-lg" to="/games/new">
          Add Game
        </Link>
      </div>
    </div>
  );
}

export default Home;
