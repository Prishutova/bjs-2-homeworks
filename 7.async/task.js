"use strict"

class AlarmClock {
	constructor() {
		this.alarmCollection = [];
		this.intervalId = undefined;
	}

	addClock(time, callback) {
		if (!time || !callback) {
			throw new Error('Отсутствуют обязательные аргументы');
		}

		const hasTheSameTime = this.alarmCollection.some((clock) => clock.time === time);

		if (hasTheSameTime) {
			console.warn("Уже присутствует звонок на это же время");
			return;
		}

		this.alarmCollection.push({
			callback,
			time,
			canCall: true,
		});
	}

	removeClock(time) {
		this.alarmCollection = this.alarmCollection.filter(clock => clock.time !== time);
	}

	getCurrentFormattedTime() {
		return new Date().toTimeString().slice(0, 5);
	}

	start() {
		if (this.intervalId) {
			return;
		}

		this.intervalId = setInterval(() => {
			const currentTime = this.getCurrentFormattedTime();

			this.alarmCollection.forEach((clock) => {
				if (clock.time === currentTime && clock.canCall) {
					clock.canCall = false;
					clock.callback();
				}
			});
		}, 1000);
	}

	stop() {
		clearInterval(this.intervalId);
		this.intervalId = null;
	}

	resetAllCalls() {
		this.alarmCollection.forEach((clock) => {
			clock.canCall = true;
		});
	}

	clearAlarms() {
		this.stop();
		this.alarmCollection = [];
	}
}