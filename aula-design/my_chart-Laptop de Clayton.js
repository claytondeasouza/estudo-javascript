document.addEventListener('DOMContentLoaded', function () {
    var ctx = document.getElementById('myChart').getContext('2d');
    var earning = document.getElementById('earning').getContext('2d');

    var myPolarChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Facebook', 'YouTube', 'X', 'Instagran', 'TikTok', 'Koo', 'Pinterest', 'Snapchat', 'LinkedIn'],
            datasets: [{
                label: 'Social Media',
                data: [1200, 1900, 3000, 7677, 5454, 1122, 878, 3979],
                backgroundColor: [
                   
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)', 
                    'rgba(255, 206, 86, 1)', 
                    'rgba(75, 192, 192, 1)', 
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 0, 255, 1)', 
                    'rgba(0, 255, 127, 1)', 
                    'rgba(255, 140, 0, 1)'
                    
                ]
            }]
        },
        options: {
            responsive: true,
        }
    });

    var myBarChart = new Chart(earning, {
        type: 'bar',
        data: {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            datasets: [{
                label: 'Earning',
                data: [1200, 1090, 3000, 5400, 1220, 3600, 4578, 25566, 8545, 4587, 9000],
                backgroundColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)', 
                    'rgba(255, 206, 86, 1)', 
                    'rgba(75, 192, 192, 1)', 
                    'rgba(153, 102, 255, 1)', 
                    'rgba(255, 159, 64, 1)', 
                    'rgba(255, 0, 255, 1)', 
                    'rgba(0, 255, 127, 1)', 
                    'rgba(255, 140, 0, 1)', 
                    'rgba(0, 128, 128, 1)', 
                    'rgba(128, 0, 128, 1)', 
                    'rgba(255, 215, 0, 1)' 
                ]
            }]
        },
        options: {
            responsive: true,
        }
    });
});


