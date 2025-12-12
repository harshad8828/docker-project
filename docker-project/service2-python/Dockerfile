FROM python:3.10
WORKDIR /app
COPY requirements.txt .
RUN pip install flask
COPY . .
EXPOSE 3002
CMD ["python", "app.py"]
