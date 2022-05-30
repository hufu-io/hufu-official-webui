FROM nginx:stable-alpine
COPY /src /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/nginx.conf
COPY domain.conf /etc/nginx/conf.d/default.conf
CMD ["nginx","-g","daemon off;"]
