export function JobCard(job) {
    return `
        <div class="job-card" data-job-id="${job.id}">
            <h3>${job.title}</h3>
            <p>${job.company}</p>
            <small>${job.type} - ${job.location}</small>
        </div>
    `;
}
