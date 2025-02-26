#!/bin/bash

#CI_APPLICATION_TAG=$(echo ${GIT_COMMIT:0-8})
#CI_APPLICATION_REPOSITORY="${CI_REGISTRY}/amax/aplink-dev/${RELEASE_NAME}"

envsubst < Dockerfile_tmp > Dockerfile

if [ "$BRANCH" != "dev" ];then
    envsubst < ../src/utils/constants.ts > constants.ts && cp constants.ts ../src/utils/constants.ts
fi

docker pull $CI_APPLICATION_REPOSITORY:builder ||  (docker build -t $CI_APPLICATION_REPOSITORY:builder -f ./Dockerfile_base ..; docker push $CI_APPLICATION_REPOSITORY:builder)

if [ ! -z $BUILD_BASE ];then
    docker build -t $CI_APPLICATION_REPOSITORY:builder -f ./Dockerfile_base ..; docker push $CI_APPLICATION_REPOSITORY:builder
fi

docker build -t $CI_APPLICATION_REPOSITORY:$CI_APPLICATION_TAG \
  -t $CI_APPLICATION_REPOSITORY:$LATEST_TAG \
  -f Dockerfile .. || exit 1
  # --build-arg BUILD_ENV=${BUILD_ENV} \

# docker push "$CI_APPLICATION_REPOSITORY:$CI_APPLICATION_TAG"
# docker push "$CI_APPLICATION_REPOSITORY:$LATEST_TAG"
