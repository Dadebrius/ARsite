export class UI {
  constructor(objectManager) {
    this.om = objectManager;
    this.btnRot = document.getElementById('btn-rotate');

    const colors = [0x4CC3D9, 0xff5555, 0x55ff88, 0xffcc00];
    let colorIdx = 0;

    document.getElementById('btn-color').addEventListener('click', () => {
      colorIdx = (colorIdx + 1) % colors.length;
      this.om.setColor(colors[colorIdx]);
    });

    this.btnRot.addEventListener('click', () => {
      this.om.toggleRotation();
    });

    document.getElementById('sel-model').addEventListener('change', (e) => {
      this.om.setModel(e.target.value);
    });
    
    this.om.onStateChange = () => {
      this.btnRot.textContent = `Вращение: ${this.om.rotating ? 'вкл' : 'выкл'}`;
    };
  }
}
