pipeline {
    agent any

    environment {
        IMAGE = "enrita09docker/devops-mini-project"
        NAMESPACE = "devops-project"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/enrita09docker/devops-mini-project.git'
            }
        }

        stage('Get Image Tag') {
            steps {
                script {
                    env.IMAGE_TAG = sh(
                        script: 'git rev-parse HEAD',
                        returnStdout: true
                    ).trim()
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    kubectl set image deployment/devops-app \
                    app=$IMAGE:$IMAGE_TAG \
                    -n $NAMESPACE

                    kubectl rollout status deployment/devops-app \
                    -n $NAMESPACE
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    kubectl get pods -n $NAMESPACE
                    kubectl get services -n $NAMESPACE
                '''
            }
        }
    }
}
