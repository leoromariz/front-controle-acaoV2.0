# Usa uma imagem leve de servidor web
FROM nginx:alpine

# Copia os arquivos estáticos para a pasta padrão do Nginx
COPY . /usr/share/nginx/html

# Expõe a porta 80 (padrão web)
EXPOSE 80