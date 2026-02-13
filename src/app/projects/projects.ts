import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {

  projects = [
    {
      title: 'Heart Attack Detection and Heart Rate Monitoring System',
      short: 'ESP32-based health monitoring',
      details: 'This project is a wearable health monitoring system developed using the ESP32 microcontroller to continuously measure heart rate and SpO₂ levels. Optical sensors are used to capture physiological data in real time. The system analyzes heart rate patterns and detects abnormal conditions such as sudden spikes, drops, or irregular beats that may indicate a heart attack. When critical thresholds are crossed, emergency alerts are generated to notify caretakers or medical personnel. The data is transmitted wirelessly to an IoT platform for remote monitoring, making the system useful for elderly care and continuous patient health supervision.'
    },
    {
      title: 'Intelligent Ambient-Aware AC Control',
      short: 'Smart AC automation',
      details: 'This project focuses on automating air conditioner control using environmental and occupancy data. Sensors are used to monitor ambient temperature, humidity, and human presence in a room. Based on the collected data, the system intelligently adjusts cooling levels to maintain comfort while reducing unnecessary power consumption. The automation logic ensures that the AC operates efficiently by turning off or reducing cooling when no occupants are detected. This system helps improve energy efficiency and supports smart home and smart building applications.'
    },
    {
      title: 'Noise Detection System',
      short: 'Real-time noise monitoring',
      details: 'The Noise Detection System is designed to monitor and analyze environmental sound levels in real time. A sound sensor captures noise intensity and converts it into decibel values for analysis. The system continuously checks whether the noise exceeds predefined safe limits. When excessive noise is detected, alerts can be triggered to indicate noise pollution. The collected data can be logged for long-term analysis, making the system useful for monitoring noise levels in industrial zones, residential areas, and public places.'
    },
    {
      title: 'Number Plate Detection using YOLO',
      short: 'Computer vision project',
      details: 'This project uses the YOLO (You Only Look Once) deep learning algorithm to detect vehicle number plates from images and live video streams. The system processes frames using OpenCV and applies the trained YOLO model to accurately locate number plates under different lighting and traffic conditions. The detected number plates can be further processed for character recognition or database matching. This project is highly useful for traffic monitoring, automated toll systems, surveillance, and law enforcement applications.'
    }
  ];

  selectedProject: any = null;

  openProject(project: any) {
    this.selectedProject = project;
  }

  closeProject() {
    this.selectedProject = null;
  }
}
