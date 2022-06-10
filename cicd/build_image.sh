#!/bin/bash

#CI_APPLICATION_TAG=$(echo ${GIT_COMMIT:0-8})
#CI_APPLICATION_REPOSITORY="${CI_REGISTRY}/amax/aplink-dev/${RELEASE_NAME}"

envsubst < Dockerfile_tmp > Dockerfile
docker pull $CI_APPLICATION_REPOSITORY:builder ||  (docker build -t $CI_APPLICATION_REPOSITORY:builder -f ./Dockerfile_base ..; docker push $CI_APPLICATION_REPOSITORY:builder)

docker build -t $CI_APPLICATION_REPOSITORY:$CI_APPLICATION_TAG \
  --build-arg BUILD_ENV=${BUILD_ENV} \
  -t $CI_APPLICATION_REPOSITORY:$LATEST_TAG \
  -f Dockerfile ..

docker push "$CI_APPLICATION_REPOSITORY:$CI_APPLICATION_TAG"
docker push "$CI_APPLICATION_REPOSITORY:$LATEST_TAG"
