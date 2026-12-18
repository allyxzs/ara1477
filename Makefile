.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1477 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1477 demo

grafico:
	./bin/ara1477 grafico > assets/grafico.svg

serve:
	./bin/ara1477 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1477 grafico > /tmp/ara1477-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1477-grafico-check.svg
	./bin/ara1477 demo > /dev/null
	./bin/ara1477 atlas exemplo/galaxies.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
