// =====================================================================
// PIPELINE - Pruebas E2E BDD del Sistema de Gestión de Donantes
// Proyecto separado: prueba el sistema por su URL (BASE_URL).
// Requisitos: Node.js y Java en la máquina de Jenkins, y el sistema
// (API Gateway + microservicios + MySQL) encendido en BASE_URL
// y el panel web en FRONTEND_URL. Las pruebas @web usan el Google Chrome instalado.
// Credenciales: credencial "donantes-bdd-usuario" (usuario y contraseña)
// =====================================================================
pipeline {
    agent any

    environment {
        BASE_URL = 'http://localhost:3000'
        FRONTEND_URL = 'http://localhost:5173'
        BDD_CRED = credentials('donantes-bdd-usuario')
    }

    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Instalar dependencias') {
            steps {
                bat 'node --version && npm --version'
                bat 'npm install --no-audit --no-fund --fetch-retries=5'
                bat 'npm run serenity:download'
            }
        }

        stage('Verificar que el sistema esté encendido') {
            steps {
                bat 'curl -sf %BASE_URL%/ || (echo El sistema no responde en %BASE_URL%. Enciende el backend. && exit 1)'
                bat 'curl -sf %FRONTEND_URL%/ -o NUL || (echo El panel web no responde en %FRONTEND_URL%. Enciende el frontend. && exit 1)'
            }
        }

        stage('Pruebas E2E (Cucumber + Serenity)') {
            steps {
                bat 'npm test'
            }
        }
    }

    post {
        always {
            bat 'npm run serenity:report'
            archiveArtifacts artifacts: 'target/site/serenity/**/*', allowEmptyArchive: true
            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'target/site/serenity',
                reportFiles: 'index.html',
                reportName: 'Serenity Report'
            ])
        }
    }
}
