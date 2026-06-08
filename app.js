// Înlocuiește cu username-ul tău. L-am lăsat pe cel de la curs ca să vezi că funcționează.
const GITHUB_USERNAME = 'oanaplaton'; 

document.addEventListener('DOMContentLoaded', () => {
    // Cerința: Request asincron folosind fetch
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`)
        .then(response => response.json())
        .then(data => {
            const grid = document.getElementById('projects-grid');

            if (!Array.isArray(data)) {
                grid.innerHTML = `<p style="color:red;">Eroare GitHub API: ${data.message || 'Răspuns necunoscut'}</p>`;
                return;
            }

            if (data.length === 0) {
                grid.innerHTML = `<p>Nu există repository-uri publice pe acest cont.</p>`;
                return;
            }

            const projectsToShow = data.slice(0, 5);

            projectsToShow.forEach(repo => {
                const description = repo.description ? repo.description : 'Fără descriere disponibilă.';
                const language = repo.language ? repo.language : 'Nespecificat';

                const card = document.createElement('div');
                card.className = 'project-card';

                card.innerHTML = `
                    <h3>${repo.name}</h3>
                    <p>${description}</p>
                    <div class="stats">
                        <span>💻 ${language}</span>
                        <span>⭐ ${repo.stargazers_count} | 🍴 ${repo.forks_count}</span>
                    </div>
                    <a href="${repo.html_url}" target="_blank" class="btn-link">Vezi codul pe GitHub</a>
                `;

                grid.appendChild(card);
            });
        })
        .catch(error => {
            const grid = document.getElementById('projects-grid');
            grid.innerHTML = `<p style="color:red;">Nu s-a putut conecta la GitHub: ${error.message}</p>`;
            console.error('Eroare:', error);
        });
});