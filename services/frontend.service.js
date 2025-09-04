"use strict";

const engine = require("express-engine-jsx");

/**
 * @typedef {import('moleculer').ServiceSchema} ServiceSchema Moleculer's Service Schema
 * @typedef {import('moleculer').Context} Context Moleculer's Context
 */

module.exports = {
	name: "frontend",
	dependencies: ["counter"],

	settings: {},

	actions: {
		async welcome(ctx) {
			console.log("check");
			const { value } = await ctx.call("counter.fetch", { name: "test" });

			// Render JSX component from views/welcome.jsx
			const html = engine(__dirname + "/../views/welcome.jsx", {
				counter: value,
			});
			ctx.meta.$responseType = "text/html";
			return html;
		},
		async partials(ctx) {
			// You can replace this with actual logic, e.g., reading from DB
			if (!this.counter) this.counter = 0;
			this.counter++;

			const html = engine(
				__dirname + "/../views/partials/test-counter.jsx",
				{
					props: { counter: this.counter },
				},
			);

			ctx.meta.$responseType = "text/html";
			return html;
		},
		async testCounter(ctx) {
			// Get current counter value from counter service
			const { value } = await ctx.call("counter.get", { name: "test" });

			// Render JSX partial
			const html = engine(__dirname + "/../views/test-counter.jsx", {
				props: { counter: value },
			});

			ctx.meta.$responseType = "text/html";
			return html;
		},
	},
};
