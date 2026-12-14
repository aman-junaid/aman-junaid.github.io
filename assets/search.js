const form = document.querySelector('.site-search-form');
const input = document.querySelector('#site-query');
const status = document.querySelector('.site-search-status');
const results = document.querySelector('.site-search-results');

function normalize(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const index = JSON.parse(document.querySelector('#site-search-index').textContent)
  .map(entry => ({
    ...entry,
    titleText: normalize(entry.title),
    descriptionText: normalize(entry.description),
    bodyText: normalize(entry.body)
  }));

function wordMatches(text, term) {
  return ` ${text}`.includes(` ${term}`);
}

function rank(entry, terms, phrase) {
  let score = 0;
  for (const term of terms) {
    if (wordMatches(entry.titleText, term)) score += 8;
    else if (wordMatches(entry.descriptionText, term)) score += 4;
    else if (wordMatches(entry.bodyText, term)) score += 1;
    else return 0;
  }
  return score + (entry.titleText === phrase ? 12 : 0);
}

function buildResult(entry) {
  const item = document.createElement('li');
  const heading = document.createElement('h2');
  const link = document.createElement('a');
  const description = document.createElement('p');
  link.href = entry.url;
  link.textContent = entry.title;
  heading.append(link);
  description.textContent = entry.description;
  item.append(heading, description);
  return item;
}

function search(query) {
  results.replaceChildren();
  results.hidden = true;
  const phrase = normalize(query);
  if (!phrase) {
    status.textContent = query.trim() ? 'Enter a word to search.' : '';
    return;
  }

  const terms = [...new Set(phrase.split(' '))];
  const matches = index
    .map(entry => ({ entry, score: rank(entry, terms, phrase) }))
    .filter(match => match.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

  if (!matches.length) {
    status.textContent = `No results for “${query}”.`;
    return;
  }

  results.append(...matches.map(({ entry }) => buildResult(entry)));
  results.hidden = false;
  const count = matches.length;
  status.textContent = `${count} ${count === 1 ? 'result' : 'results'} for “${query}”.`;
}

function restoreQuery() {
  input.value = (new URLSearchParams(window.location.search).get('q') || '').slice(0, input.maxLength);
  search(input.value);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = input.value.trim();
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  if (url.href !== window.location.href) history.pushState(null, '', url);
  search(query);
});
form.hidden = false;
restoreQuery();
window.addEventListener('popstate', restoreQuery);
