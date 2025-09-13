import {JobCard} from './JobCard.js';

export function JobList(jobs) {
    if (jobs.length == 0) {
        return `<p>No jobs found.</p>`;
    }

    const jobCardHTML = jobs.map(job => JobCard(job)).join('');

    return `
        <section class='job-list'>
            ${jobCardHTML}
        </section>
    `
}
