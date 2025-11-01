import Chart from 'chart.js/auto';

var context = document.getElementById('viz').getContext('2d');
var bubbleContext = document.getElementById('bubble').getContext('2d');

var chart = new Chart(context, {
  type: 'line',
  data: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Mein Datensatz',
        backgroundColor: 'rgb(255, 99, 132)',
        borderColor: 'rgb(255, 99, 132)',
        data: [0, 10, 5, 2, 20, 30, 45],
      },
    ],
  },
  options: {},
});

var options = {
  events: ['click'],
};
var data = {
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [
    {
      label: 'Mein Datensatz',
      backgroundColor: 'rgb(255, 99, 132)',
      borderColor: 'rgb(255, 99, 132)',
      data: [0, 10, 5, 2, 20, 30, 45],
    },
  ],
};

var bubbleChart = new Chart(bubbleContext, {
  type: 'bubble',
  data: data,
  options: options,
});

var pieContext = document.getElementById('pieChart').getContext('2d');

var pieChart = new Chart(pieContext, {
  type: 'pie',
  data: {
    labels: ['Äpfel', 'Bananen', 'Orangen', 'Trauben', 'Erdbeeren'],
    datasets: [
      {
        label: 'Obstverkauf',
        data: [30, 25, 20, 15, 10],
        backgroundColor: [
          'rgb(255, 99, 132)',
          'rgb(255, 205, 86)',
          'rgb(54, 162, 235)',
          'rgb(153, 102, 255)',
          'rgb(255, 159, 64)',
        ],
        hoverOffset: 4,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Obstverkauf nach Sorte',
      },
    },
  },
});
