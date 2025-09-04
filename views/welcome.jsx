// views/welcome.jsx

import Counter from "./partials/test-counter";

<>
	<html lang="en">
		<head>
			<meta charset="UTF-8" />
			<title>Welcome Page</title>
			<script src="https://cdn.jsdelivr.net/npm/htmx.org@2.0.6/dist/htmx.min.js"></script>
			<style>
				{`
          body { font-family: sans-serif; background: #f0f0f0; display: flex; justify-content: center; align-items: center; height: 100vh; }
          .box { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); text-align: center; }
        `}
			</style>
		</head>
		<body>
			<div className="box">
				<h1>🚀 Welcome to Moleculer with JSX and HTMX!</h1>
				<p>
					This page is rendered from a JSX file. Use this button to
					test htmx partial and dynamic variable as a counter
				</p>
				<Counter props={props} />
			</div>
		</body>
	</html>
</>;
