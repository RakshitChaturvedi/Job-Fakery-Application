import { fetchJobs } from "./services/api";
import { JobList } from "./components/JobList";

const appRoot = document.getElementById('app-root')

let appState = {
    jobs: [],
    isLoading: true,
    currentUserRole: 'seeker',
    currentView: 'list',
    selectedJobId: null,
}

// Function to render UI based on current state
function render() {
    console.log("Rendering view:", appState.currentView);
    if (appState.isLoading) {
        appRoot.innerHTML = `<h2>Loading jobs...</h2>`;
        return;
    }
    
    // Rendering component based on current view
    if (appState.currentView == 'list'){
        appRoot.innerHTML = JobList(appState.jobs);
    }
    else if (appState.currentView == 'detail') {
        // Find selected job from jobs array
        const selectedJob = appState.jobs.find(job => job.id === appState.selectedJobId);
        if (selectedJob) {
            appRoot.innerHTML = 
            `
            <div>
                <button id="back-to-list"><- Back to List</button>
                <h2>${selectedJob.title}</h2>
                <p>${selectedJob.company}</p>
                <p>${selectedJob.description}</p>
            </div>
            `;
        }
        else {
            appRoot.innerHTML = `
                <p>Job not found. <button id="back-to-list><- Back to List</button></p>
            `;
        }
    }
}

// Runs when the app starts
async function init() {
    // Fetch jobs from API
    const jobsData = await fetchJobs();

    // Upload state
    appState.jobs = jobsData;
    appState.isLoading = false;

    render();
}

appRoot.addEventListener('click', (event) => {
    // check if job card was clicked
    const jobCard = event.target.closest('.job-card');
    if (jobCard) {
        const jobId = jobCard.dataset.jobId;
        appState.selectedJobId = jobId;
        render();
        return;
    }

    if (event.target.id === 'back-to-list') {
        appState.currentView = 'list';
        appState.selectedJobId = null;
        render();
        return;
    }
});

init();