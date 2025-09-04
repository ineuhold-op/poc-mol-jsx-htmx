<button
	hx-get="/test/partials/test-counter"
	id="test-counter-btn"
	hx-swap="outerHTML"
>
	test: {props.counter}
</button>;
