// services/posts.service.js
"use strict";

const DbService = require("moleculer-db");
const MongoAdapter = require("moleculer-db-adapter-mongo");

module.exports = {
	name: "posts",
	mixins: [DbService],

	adapter: new MongoAdapter("mongodb://localhost:27017/moleculer-crud"),
	collection: "posts",

	settings: {
		fields: ["_id", "title", "content", "createdAt"],

		entityValidator: {
			title: "string|min:3",
			content: "string|min:5",
		},
	},

	hooks: {
		before: {
			create(ctx) {
				ctx.params.createdAt = new Date();
			},
		},
	},
};
