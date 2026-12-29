// ==UserScript==
// @name         AniList CleanSlate
// @namespace    anilist-safe-cleaner
// @version      1.0.0
// @description  Preview and safely delete anime list entries
// @match        https://anilist.co/user/*/animelist*
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const API = 'https://anilist.co/graphql';
  const delay = ms => new Promise(r => setTimeout(r, ms));

  const box = document.createElement('div');
  Object.assign(box.style, {
    position: 'fixed', top: '100px', right: '20px',
    zIndex: '999999', background: '#20232a',
    color: 'white', padding: '18px', borderRadius: '10px',
    width: '300px', font: '14px Arial',
    boxShadow: '0 4px 20px #0008'
  });

  box.innerHTML = `
    <h3>AniList Safe Cleaner</h3>
    <p id="status">Ready. First scan your anime list.</p>
    <p id="count"></p>
    <button id="scan">Scan Anime List</button>
    <button id="remove" disabled>Delete All Anime</button>
  `;

  document.body.appendChild(box);

  const status = box.querySelector('#status');
  const count = box.querySelector('#count');
  const scanBtn = box.querySelector('#scan');
  const deleteBtn = box.querySelector('#remove');

  let entries = [];

  function getToken() {
    for (const s of document.scripts) {
      const match = s.textContent.match(
        /window\.al_token\s*=\s*["']([^"']+)["']/
      );
      if (match) return match[1];
    }
    throw new Error('AniList CSRF token not found. Stop here.');
  }

  async function api(query, variables = {}) {
    const response = await fetch(API, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Csrf-Token': getToken()
      },
      body: JSON.stringify({ query, variables })
    });

    const json = await response.json();

    if (!response.ok || json.errors) {
      throw new Error(
        json.errors?.map(e => e.message).join('; ') ||
        `HTTP ${response.status}`
      );
    }
    return json.data;
  }

  async function scan() {
    scanBtn.disabled = true;
    deleteBtn.disabled = true;
    status.textContent = 'Scanning...';

    try {
      const username = location.pathname.split('/')[2];

      const query = `
        query ($name: String!) {
          MediaListCollection(userName: $name, type: ANIME) {
            lists {
              entries {
                id
                media {
                  title {
                    romaji
                  }
                }
              }
            }
          }
        }
      `;

      const data = await api(query, { name: username });

      const unique = new Map();

      for (const list of data.MediaListCollection.lists) {
        for (const entry of list.entries) {
          unique.set(entry.id, entry);
        }
      }

      entries = [...unique.values()];

      count.textContent = `Found: ${entries.length} anime entries`;
      status.textContent = 'Scan completed. Check the count.';
      deleteBtn.disabled = entries.length === 0;

    } catch (e) {
      status.textContent = 'ERROR: ' + e.message;
      console.error(e);
    } finally {
      scanBtn.disabled = false;
    }
  }

  async function removeAll() {
    if (!entries.length) return;

    const confirmation = prompt(
      `This will permanently delete ${entries.length} anime entries.\n\nType DELETE to continue:`
    );

    if (confirmation !== 'DELETE') return;

    scanBtn.disabled = true;
    deleteBtn.disabled = true;

    let success = 0;
    let failed = 0;

    const mutation = `
      mutation ($id: Int) {
        DeleteMediaListEntry(id: $id) {
          deleted
        }
      }
    `;

    for (const entry of entries) {
      try {
        const data = await api(mutation, { id: entry.id });

        if (data.DeleteMediaListEntry.deleted === true) {
          success++;
        } else {
          failed++;
        }
      } catch (e) {
        failed++;
        console.error('Failed:', entry.id, e);
      }

      status.textContent =
        `Deleted: ${success} | Failed: ${failed} | Total: ${entries.length}`;

      await delay(700);
    }

    status.textContent += ' — Finished.';

    entries = [];
    count.textContent = `Successful: ${success} | Failed: ${failed}`;

    scanBtn.disabled = false;
  }

  scanBtn.addEventListener('click', scan);
  deleteBtn.addEventListener('click', removeAll);
})();
