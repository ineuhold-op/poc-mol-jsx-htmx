// services/counter.service.js
"use strict";

const DbService = require("moleculer-db");
const MongoAdapter = require("moleculer-db-adapter-mongo");

module.exports = {
	name: "counter",
	mixins: [DbService],

	adapter: new MongoAdapter(process.env.MONGO_URI),
	collection: "counters",

	settings: {
		fields: ["_id", "name", "value"],
	},

	actions: {
		fetch: {
			// Define parameters expected by this action
			params: {
				name: { type: "string" }, // `name` is required
			},
			async handler(ctx) {
				// Try to find the counter document
				let doc = await this.adapter.findOne({ name: ctx.params.name });

				// If it doesn't exist, create it with value 0
				if (!doc) {
					doc = await this.adapter.insert({
						name: ctx.params.name,
						value: 0,
					});
				}

				// Return the counter value
				return { value: doc.value };
			},
		},

		async inc(ctx) {
			let doc = await this.adapter.findOne({ name: ctx.params.name });
			if (!doc) {
				doc = await this.adapter.insert({
					name: ctx.params.name,
					value: 1,
				});
			} else {
				doc.value += 1;
				await this.adapter.updateById(doc._id, {
					$set: { value: doc.value },
				});
			}
			return { value: doc.value };
		},

		async dec(ctx) {
			let doc = await this.adapter.findOne({ name: ctx.params.name });
			if (!doc) {
				doc = await this.adapter.insert({
					name: ctx.params.name,
					value: -1,
				});
			} else {
				doc.value -= 1;
				await this.adapter.updateById(doc._id, {
					$set: { value: doc.value },
				});
			}
			return { value: doc.value };
		},
	},
};
